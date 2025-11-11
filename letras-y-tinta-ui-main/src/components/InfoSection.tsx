import { Headphones, Truck, Shield } from "lucide-react";

const features = [
  {
    id: 1,
    icon: Headphones,
    title: "Atención personalizada",
    description: "Asesoramiento experto para encontrar lo que necesitas",
  },
  {
    id: 2,
    icon: Truck,
    title: "Envíos rápidos",
    description: "Entrega a todo el país en tiempo récord",
  },
  {
    id: 3,
    icon: Shield,
    title: "Pagos seguros",
    description: "Múltiples métodos de pago confiables",
  },
];

export const InfoSection = () => {
  return (
    <section className="py-16 bg-secondary/50">
      <div className="container mx-auto px-4">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {features.map((feature) => {
            const Icon = feature.icon;
            return (
              <div key={feature.id} className="flex flex-col items-center text-center">
                <div className="w-16 h-16 rounded-full bg-primary flex items-center justify-center mb-4">
                  <Icon className="w-8 h-8 text-primary-foreground" />
                </div>
                <h3 className="text-xl font-semibold mb-2 text-foreground">
                  {feature.title}
                </h3>
                <p className="text-muted-foreground">
                  {feature.description}
                </p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};
