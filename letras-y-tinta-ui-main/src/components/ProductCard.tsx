import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardFooter } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { ShoppingCart, Heart } from "lucide-react";
import { useCart } from "@/contexts/CartContext";

interface ProductCardProps {
  id: string;
  image: string;
  name: string;
  price: number;
  originalPrice?: number;
  isNew?: boolean;
  isOnSale?: boolean;
  category?: string;
  description?: string;
}

export const ProductCard = ({ 
  id,
  image, 
  name, 
  price, 
  originalPrice, 
  isNew, 
  isOnSale,
  category,
  description,
}: ProductCardProps) => {
  const navigate = useNavigate();
  const { addToCart } = useCart();
  const [isWishlisted, setIsWishlisted] = useState(false);

  const handleAddToCart = (e: React.MouseEvent) => {
    e.stopPropagation();
    addToCart({ id, image, name, price, originalPrice, isNew, isOnSale, category, description });
  };

  return (
    <Card 
      className="card-hover overflow-hidden group cursor-pointer"
      onClick={() => navigate(`/product/${id}`)}
    >
      <div className="relative aspect-square overflow-hidden bg-secondary/30">
        <img
          src={image}
          alt={name}
          className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-105"
        />
        {(isNew || isOnSale) && (
          <div className="absolute top-2 left-2 flex flex-col gap-1">
            {isNew && (
              <Badge className="bg-accent text-accent-foreground">Nuevo</Badge>
            )}
            {isOnSale && (
              <Badge className="bg-destructive text-destructive-foreground">Oferta</Badge>
            )}
          </div>
        )}
        <Button
          size="icon"
          variant="secondary"
          className={`absolute top-2 right-2 opacity-0 group-hover:opacity-100 transition-opacity shadow-md ${
            isWishlisted ? "text-destructive" : ""
          }`}
          onClick={(e) => {
            e.stopPropagation();
            setIsWishlisted(!isWishlisted);
          }}
        >
          <Heart className={`h-4 w-4 ${isWishlisted ? "fill-current" : ""}`} />
        </Button>
      </div>
      
      <CardContent className="p-4">
        <h3 className="font-semibold text-card-foreground line-clamp-2 mb-2">
          {name}
        </h3>
        <div className="flex items-baseline gap-2">
          <span className="text-xl font-bold text-primary">
            ${price.toFixed(2)}
          </span>
          {originalPrice && (
            <span className="text-sm text-muted-foreground line-through">
              ${originalPrice.toFixed(2)}
            </span>
          )}
        </div>
      </CardContent>
      
      <CardFooter className="p-4 pt-0">
        <Button 
          className="w-full" 
          size="sm"
          onClick={handleAddToCart}
        >
          <ShoppingCart className="mr-2 h-4 w-4" />
          Agregar al carrito
        </Button>
      </CardFooter>
    </Card>
  );
};
