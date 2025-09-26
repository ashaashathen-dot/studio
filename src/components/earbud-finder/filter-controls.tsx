"use client";

import { Checkbox } from "@/components/ui/checkbox";
import { Label } from "@/components/ui/label";
import { Slider } from "@/components/ui/slider";
import { brands } from "@/lib/data";
import { DollarSign, Tags } from "lucide-react";

interface FilterControlsProps {
  priceRange: [number, number];
  onPriceChange: (value: [number, number]) => void;
  selectedBrands: string[];
  onBrandChange: (brand: string, checked: boolean) => void;
}

export function FilterControls({
  priceRange,
  onPriceChange,
  selectedBrands,
  onBrandChange,
}: FilterControlsProps) {
  return (
    <aside className="space-y-6">
      <div className="p-6 bg-card rounded-lg shadow-sm">
        <h3 className="text-lg font-semibold mb-4 flex items-center gap-2">
          <DollarSign className="h-5 w-5" />
          Price Range
        </h3>
        <Slider
          min={0}
          max={500}
          step={10}
          value={priceRange}
          onValueChange={(value) => onPriceChange(value as [number, number])}
        />
        <div className="flex justify-between text-sm text-muted-foreground mt-2">
          <span>${priceRange[0]}</span>
          <span>${priceRange[1]}</span>
        </div>
      </div>

      <div className="p-6 bg-card rounded-lg shadow-sm">
        <h3 className="text-lg font-semibold mb-4 flex items-center gap-2">
          <Tags className="h-5 w-5" />
          Brands
        </h3>
        <div className="space-y-3">
          {brands.map((brand) => (
            <div key={brand} className="flex items-center space-x-2">
              <Checkbox
                id={brand}
                checked={selectedBrands.includes(brand)}
                onCheckedChange={(checked) => onBrandChange(brand, !!checked)}
              />
              <Label htmlFor={brand} className="font-normal">
                {brand}
              </Label>
            </div>
          ))}
        </div>
      </div>
    </aside>
  );
}
