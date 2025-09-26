"use client";

import { useState, useMemo } from 'react';
import { earbuds } from '@/lib/data';
import { Header } from '@/components/earbud-finder/header';
import { FilterControls } from '@/components/earbud-finder/filter-controls';
import { ProductList } from '@/components/earbud-finder/product-list';
import { AiSuggester } from '@/components/earbud-finder/ai-suggester';

export default function Home() {
  const [priceRange, setPriceRange] = useState<[number, number]>([0, 500]);
  const [selectedBrands, setSelectedBrands] = useState<string[]>([]);

  const handlePriceChange = (value: [number, number]) => {
    setPriceRange(value);
  };

  const handleBrandChange = (brand: string, checked: boolean) => {
    setSelectedBrands(prev => 
      checked ? [...prev, brand] : prev.filter(b => b !== brand)
    );
  };

  const filteredEarbuds = useMemo(() => {
    return earbuds.filter(earbud => {
      const isInPriceRange = earbud.price >= priceRange[0] && earbud.price <= priceRange[1];
      const isBrandSelected = selectedBrands.length === 0 || selectedBrands.includes(earbud.brand);
      return isInPriceRange && isBrandSelected;
    });
  }, [priceRange, selectedBrands]);

  return (
    <div className="bg-background min-h-screen">
      <Header />
      <main className="container mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="grid grid-cols-1 lg:grid-cols-4 gap-8 items-start">
          <div className="lg:col-span-1 lg:sticky lg:top-24">
            <FilterControls
              priceRange={priceRange}
              onPriceChange={handlePriceChange}
              selectedBrands={selectedBrands}
              onBrandChange={handleBrandChange}
            />
          </div>
          <div className="lg:col-span-3 space-y-8">
            <AiSuggester />
            <ProductList earbuds={filteredEarbuds} />
          </div>
        </div>
      </main>
    </div>
  );
}
