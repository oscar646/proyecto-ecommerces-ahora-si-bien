import { Button } from "@/components/ui/button";
import { useNavigate } from "react-router-dom";

const categories = [
  { name: "Cuadernos", id: "cuadernos" },
  { name: "Útiles escolares", id: "utiles" },
  { name: "Arte y oficina", id: "arte" },
  { name: "Libros", id: "libros" },
  { name: "Ofertas", id: "ofertas" },
];

export const CategoryNav = () => {
  const navigate = useNavigate();
  return (
    <nav className="w-full bg-primary shadow-md">
      <div className="container mx-auto px-4">
        <div className="flex items-center justify-center gap-1 overflow-x-auto py-1">
          {categories.map((category) => (
            <Button
              key={category.name}
              variant="ghost"
              className="text-primary-foreground hover:bg-primary-foreground/10 hover:text-primary-foreground transition-all whitespace-nowrap"
              onClick={() => navigate(`/catalog?category=${category.id}`)}
            >
              {category.name}
            </Button>
          ))}
        </div>
      </div>
    </nav>
  );
};
