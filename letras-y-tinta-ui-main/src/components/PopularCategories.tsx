import { BookOpen, PenTool, Palette, Laptop } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";
import { useNavigate } from "react-router-dom";

const categories = [
  {
    id: 1,
    name: "Papelería",
    icon: PenTool,
    categoryId: "utiles",
  },
  {
    id: 2,
    name: "Arte",
    icon: Palette,
    categoryId: "arte",
  },
  {
    id: 3,
    name: "Libros",
    icon: BookOpen,
    categoryId: "libros",
  },
  {
    id: 4,
    name: "Tecnología escolar",
    icon: Laptop,
    categoryId: "utiles",
  },
];

export const PopularCategories = () => {
  const navigate = useNavigate();
  
  return (
    <section className="py-16 bg-secondary/30">
      <div className="container mx-auto px-4">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold mb-3 text-foreground">
            Categorías Populares
          </h2>
          <p className="text-muted-foreground text-lg">
            Explora nuestras categorías más buscadas
          </p>
        </div>
        
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 md:gap-6">
          {categories.map((category) => {
            const Icon = category.icon;
            return (
              <div key={category.id} onClick={() => navigate(`/catalog?category=${category.categoryId}`)}>
                <Card className="card-hover cursor-pointer bg-card h-full">
                  <CardContent className="flex flex-col items-center justify-center p-6 md:p-8">
                    <div className="w-16 h-16 md:w-20 md:h-20 rounded-full bg-primary/10 flex items-center justify-center mb-4">
                      <Icon className="w-8 h-8 md:w-10 md:h-10 text-primary" />
                    </div>
                    <h3 className="font-semibold text-center text-foreground text-sm md:text-base">
                      {category.name}
                    </h3>
                  </CardContent>
                </Card>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};
