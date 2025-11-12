import Header from "@/components/Header";
import Footer from "@/components/Footer";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { ExternalLink } from "lucide-react";

const partners = [
  {
    id: 1,
    name: "FIFA",
    description: "Comprehensive FIFA information hub featuring tournaments, teams, players, and historical data from the world of football.",
    website: "https://fifa-info-hub-rliao3091.replit.app/",
    logo: "FIFA"
  }
];

export default function Partners() {
  return (
    <div className="min-h-screen">
      <Header />
      <main>
        <section className="py-12 md:py-16 bg-gradient-to-b from-primary/5 to-background">
          <div className="max-w-7xl mx-auto px-6 lg:px-8">
            <div className="text-center">
              <h1 className="text-4xl md:text-5xl lg:text-6xl font-semibold tracking-tight mb-6">
                Our Partners
              </h1>
              <p className="text-xl text-muted-foreground max-w-3xl mx-auto leading-relaxed">
                We collaborate with industry-leading companies to deliver exceptional solutions to our clients
              </p>
            </div>
          </div>
        </section>

        <section className="py-12 md:py-16 bg-background">
          <div className="max-w-7xl mx-auto px-6 lg:px-8">
            <div className="grid md:grid-cols-2 gap-8">
              {partners.map((partner) => (
                <Card 
                  key={partner.id} 
                  className="hover-elevate cursor-pointer"
                  data-testid={`card-partner-${partner.id}`}
                >
                  <CardHeader>
                    <div className="flex items-start justify-between gap-4">
                      <div className="flex items-center gap-4">
                        <div className="w-12 h-12 rounded-md bg-primary/10 flex items-center justify-center">
                          <span className="text-lg font-semibold text-primary">
                            {partner.logo}
                          </span>
                        </div>
                        <div>
                          <CardTitle>{partner.name}</CardTitle>
                        </div>
                      </div>
                      <a
                        href={partner.website}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-muted-foreground hover:text-foreground transition-colors"
                        data-testid={`link-partner-${partner.id}`}
                      >
                        <ExternalLink className="h-5 w-5" />
                      </a>
                    </div>
                    <CardDescription className="mt-4">
                      {partner.description}
                    </CardDescription>
                  </CardHeader>
                </Card>
              ))}
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
}
