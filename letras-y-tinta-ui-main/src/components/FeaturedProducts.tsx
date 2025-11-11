import { useState, useEffect } from "react";
import { ProductCard } from "./ProductCard";
import { api } from "@/services/api";

export const FeaturedProducts = () => {
  const [products, setProducts] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchProducts = async () => {
      try {
        const data = await api.getProducts();
        // Asegurar que siempre sea un array y formatear correctamente
        const formatted = (Array.isArray(data) ? data : []).slice(0, 4).map((product) => ({
          ...product,
          originalPrice: product.original_price,
          isNew: Boolean(product.is_new),
          isOnSale: Boolean(product.is_on_sale),
          price: typeof product.price === 'string' ? parseFloat(product.price) : product.price,
        }));
        setProducts(formatted);
      } catch (error) {
        console.error("Error fetching featured products:", error);
        setProducts([]); // Establecer array vacío en caso de error
      } finally {
        setLoading(false);
      }
    };

    fetchProducts();
  }, []);

  return (
    <section className="py-16 bg-background">
      <div className="container mx-auto px-4">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold mb-3 text-foreground">
            Productos Destacados
          </h2>
          <p className="text-muted-foreground text-lg">
            Descubre nuestra selección especial de artículos premium
          </p>
        </div>
        
        {loading ? (
          <div className="text-center py-8">
            <p className="text-muted-foreground">Cargando productos...</p>
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {products.map((product) => (
              <ProductCard key={product.id} {...product} />
            ))}
          </div>
        )}
      </div>
    </section>
  );
};
