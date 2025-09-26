import type { Earbud } from "@/lib/data";
import { ProductCard } from "./product-card";

interface ProductListProps {
  earbuds: Earbud[];
}

export function ProductList({ earbuds }: ProductListProps) {
  return (
    <section>
      <h2 className="text-2xl font-bold mb-6">Our Top Earbuds</h2>
      {earbuds.length > 0 ? (
        <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-6">
          {earbuds.map((earbud) => (
            <ProductCard key={earbud.id} earbud={earbud} />
          ))}
        </div>
      ) : (
        <div className="text-center py-16 bg-card rounded-lg shadow-sm">
          <p className="text-muted-foreground">No earbuds match your criteria.</p>
          <p className="text-sm text-muted-foreground mt-1">Try adjusting your filters.</p>
        </div>
      )}
    </section>
  );
}
