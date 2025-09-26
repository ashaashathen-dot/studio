import Image from "next/image";
import { Card, CardContent, CardHeader } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import type { Earbud } from "@/lib/data";
import { PlaceHolderImages } from "@/lib/placeholder-images";
import { Star } from "lucide-react";

interface ProductCardProps {
  earbud: Earbud;
}

function StarRating({ rating }: { rating: number }) {
  return (
    <div className="flex items-center gap-0.5">
      {[...Array(5)].map((_, i) => (
        <Star
          key={i}
          className={`h-4 w-4 ${
            i < Math.floor(rating)
              ? "text-yellow-400 fill-yellow-400"
              : "text-gray-300 fill-gray-300"
          }`}
        />
      ))}
      <span className="ml-2 text-sm text-muted-foreground">({rating})</span>
    </div>
  );
}

export function ProductCard({ earbud }: ProductCardProps) {
  const image = PlaceHolderImages.find((img) => img.id === earbud.imageId);

  return (
    <Card className="overflow-hidden transition-shadow hover:shadow-lg h-full flex flex-col">
      <CardHeader className="p-0">
        {image && (
          <Image
            src={image.imageUrl}
            alt={image.description}
            data-ai-hint={image.imageHint}
            width={400}
            height={400}
            className="w-full h-48 object-cover"
          />
        )}
      </CardHeader>
      <CardContent className="p-4 flex-grow flex flex-col">
        <div className="flex-grow">
          <Badge variant="secondary" className="mb-2">{earbud.brand}</Badge>
          <h3 className="text-lg font-semibold mb-1 leading-tight">{earbud.name}</h3>
          <div className="mb-2">
            <StarRating rating={earbud.rating} />
          </div>
          <div className="flex flex-wrap gap-1 text-xs mb-4">
            {earbud.features.map(feature => (
              <Badge key={feature} variant="outline" className="font-normal">{feature}</Badge>
            ))}
          </div>
        </div>
        <div className="text-2xl font-bold text-primary mt-auto">
          ${earbud.price}
        </div>
      </CardContent>
    </Card>
  );
}
