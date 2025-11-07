import { Card, CardContent } from "@/components/ui/card";
import { Users, Award, Code2, TrendingUp } from "lucide-react";

const stats = [
  { icon: Users, value: "500+", label: "Clients Served" },
  { icon: Award, value: "15+", label: "Years Experience" },
  { icon: Code2, value: "1000+", label: "Projects Delivered" },
  { icon: TrendingUp, value: "98%", label: "Client Satisfaction" },
];

export default function About() {
  return (
    <section id="about" className="py-20 md:py-32 bg-background">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-12 items-center mb-20">
          <div>
            <h2 className="text-3xl md:text-4xl font-semibold tracking-tight mb-6">
              About TavlidaSoft
            </h2>
            <p className="text-lg text-muted-foreground mb-6 leading-relaxed">
              For over 15 years, TavlidaSoft has been at the forefront of software innovation,
              helping businesses worldwide transform their operations through technology.
            </p>
            <p className="text-lg text-muted-foreground mb-6 leading-relaxed">
              Our team of expert developers, designers, and strategists work collaboratively
              to deliver solutions that don't just meet expectations—they exceed them.
            </p>
            <p className="text-lg text-muted-foreground leading-relaxed">
              We believe in building long-term partnerships with our clients, providing
              ongoing support and innovation to ensure your continued success in an
              ever-evolving digital landscape.
            </p>
          </div>
          <div className="grid grid-cols-2 gap-6">
            {stats.map((stat, index) => {
              const Icon = stat.icon;
              return (
                <Card key={index} data-testid={`stat-card-${index}`}>
                  <CardContent className="p-6">
                    <Icon className="h-8 w-8 text-primary mb-4" />
                    <div className="text-3xl font-semibold mb-2">{stat.value}</div>
                    <div className="text-sm text-muted-foreground">{stat.label}</div>
                  </CardContent>
                </Card>
              );
            })}
          </div>
        </div>

        <div className="bg-primary/5 rounded-md p-8 md:p-12">
          <h3 className="text-2xl md:text-3xl font-semibold tracking-tight mb-4 text-center">
            Our Mission
          </h3>
          <p className="text-lg text-center text-muted-foreground max-w-3xl mx-auto leading-relaxed">
            To empower businesses through innovative software solutions that drive growth,
            enhance efficiency, and create lasting competitive advantages in the digital age.
          </p>
        </div>
      </div>
    </section>
  );
}
