import { Button } from "@/components/ui/button";
import { useNavigate } from "react-router-dom";
import heroBanner from "@/assets/hero-banner.jpg";

export const HeroBanner = () => {
  const navigate = useNavigate();
  return (
    <section className="relative w-full h-[500px] md:h-[600px] overflow-hidden">
      <div
        className="absolute inset-0 bg-cover bg-center"
        style={{ backgroundImage: `url(${heroBanner})` }}
      >
        <div className="absolute inset-0 hero-gradient opacity-90"></div>
      </div>
      
      <div className="relative container mx-auto px-4 h-full flex items-center">
        <div className="max-w-2xl text-primary-foreground">
          <h2 className="text-4xl md:text-6xl font-bold mb-4 text-balance">
            Inspírate, escribe y aprende con Letras & Tinta
          </h2>
          <p className="text-lg md:text-xl mb-8 opacity-95">
            Descubre nuestra selección de cuadernos, útiles escolares, libros y materiales de arte para dar vida a tus ideas.
          </p>
          <Button 
            size="lg" 
            variant="secondary" 
            className="bg-accent hover:bg-accent/90 text-accent-foreground font-semibold shadow-lg"
            onClick={() => navigate("/catalog")}
          >
            Explorar catálogo
          </Button>
        </div>
      </div>
    </section>
  );
};
