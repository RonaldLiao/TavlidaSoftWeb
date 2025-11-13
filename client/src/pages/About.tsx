import { useEffect } from "react";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Link, useLocation } from "wouter";
import { Users, Award, Code2, TrendingUp, Target, Heart, Zap, Shield, Gamepad2 } from "lucide-react";

const stats = [
  { icon: Users, value: "500+", label: "Clients Served" },
  { icon: Award, value: "15+", label: "Years Experience" },
  { icon: Code2, value: "1000+", label: "Projects Delivered" },
  { icon: TrendingUp, value: "98%", label: "Client Satisfaction" },
];

const values = [
  {
    icon: Target,
    title: "Excellence",
    description: "We pursue excellence in every project, delivering solutions that exceed expectations and drive measurable results."
  },
  {
    icon: Heart,
    title: "Partnership",
    description: "We build long-term relationships with our clients, becoming trusted partners in their digital transformation journey."
  },
  {
    icon: Zap,
    title: "Innovation",
    description: "We stay ahead of technology trends, continuously innovating to provide cutting-edge solutions for modern challenges."
  },
  {
    icon: Shield,
    title: "Integrity",
    description: "We operate with transparency and honesty, ensuring our clients can trust us with their most critical business needs."
  },
];

export default function About() {
  const [, setLocation] = useLocation();
  
  // Handle hash navigation on page load
  useEffect(() => {
    const hash = window.location.hash;
    if (hash === "#our-story") {
      // Use a longer timeout to ensure DOM is fully rendered
      const scrollToSection = () => {
        const element = document.querySelector("#our-story");
        if (element) {
          element.scrollIntoView({ behavior: "smooth" });
        }
      };
      
      // Try immediately and after delays to ensure it works
      setTimeout(scrollToSection, 100);
      setTimeout(scrollToSection, 300);
    } else {
      // No hash, scroll to top
      window.scrollTo({ top: 0, behavior: "smooth" });
    }
  }, []);
  
  const handleContactClick = () => {
    setLocation("/");
    setTimeout(() => {
      const element = document.querySelector("#contact");
      element?.scrollIntoView({ behavior: "smooth" });
    }, 100);
  };

  return (
    <div className="min-h-screen">
      <Header />
      <main>
        <section className="py-12 md:py-16 bg-gradient-to-b from-primary/5 to-background">
          <div className="max-w-7xl mx-auto px-6 lg:px-8">
            <div className="text-center">
              <h1 className="text-4xl md:text-5xl lg:text-6xl font-semibold tracking-tight mb-6">
                About TavlidaSoft
              </h1>
              <p className="text-xl text-muted-foreground max-w-3xl mx-auto leading-relaxed">
                Empowering businesses through innovative software solutions since 2008
              </p>
            </div>
          </div>
        </section>

        <section className="py-12 md:py-16 bg-background">
          <div className="max-w-7xl mx-auto px-6 lg:px-8">
            <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-start">
              <div>
                <h2 id="our-story" className="text-3xl md:text-4xl font-semibold tracking-tight mb-6">
                  Our Story
                </h2>
                <p className="text-lg text-muted-foreground mb-6 leading-relaxed">
                  Our name tells our story. "Tavlida" combines <span className="font-semibold text-foreground">tavli</span>—a 
                  classic Greek game of strategy and skill—with <span className="font-semibold text-foreground">da</span>, 
                  meaning community. Just like the game brings people together around a board, we bring 
                  businesses and technology together through collaborative partnerships.
                </p>
                <div className="mb-6">
                  <a 
                    href="https://greek-tavli-rliao3091.replit.app" 
                    target="_blank" 
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 text-primary hover:text-primary/80 transition-colors"
                    data-testid="link-tavli-game-external"
                  >
                    <span className="bg-primary p-2 rounded-md">
                      <Gamepad2 className="h-5 w-5 text-primary-foreground" />
                    </span>
                    <span className="font-medium">Tavli Game</span>
                  </a>
                </div>
                <p className="text-lg text-muted-foreground mb-6 leading-relaxed">
                  Founded in 2008, TavlidaSoft began with a simple vision: to help businesses harness
                  the power of technology to achieve their goals. What started as a small team of
                  passionate developers has grown into a full-service software company serving clients
                  across the globe.
                </p>
                <p className="text-lg text-muted-foreground mb-6 leading-relaxed">
                  Over the past 15 years, we've worked with startups, mid-sized companies, and
                  enterprise organizations, delivering custom software solutions that solve real
                  business problems. Our expertise spans web applications, mobile apps, cloud
                  infrastructure, and enterprise systems.
                </p>
                <p className="text-lg text-muted-foreground leading-relaxed">
                  Today, we're proud to be a trusted partner for hundreds of businesses, helping
                  them navigate digital transformation and stay competitive in an ever-changing
                  technological landscape.
                </p>
              </div>
              <div className="bg-primary/5 rounded-md p-8 md:p-12">
                <h3 className="text-2xl md:text-3xl font-semibold tracking-tight mb-4">
                  Our Mission
                </h3>
                <p className="text-lg text-muted-foreground mb-8 leading-relaxed">
                  To empower businesses through innovative software solutions that drive growth,
                  enhance efficiency, and create lasting competitive advantages in the digital age.
                </p>
                <h3 className="text-2xl md:text-3xl font-semibold tracking-tight mb-4">
                  Our Vision
                </h3>
                <p className="text-lg text-muted-foreground leading-relaxed">
                  To be the leading software partner for businesses seeking transformative
                  technology solutions that enable sustainable growth and operational excellence.
                </p>
              </div>
            </div>
          </div>
        </section>

        <section className="py-16 md:py-24 bg-primary/5">
          <div className="max-w-7xl mx-auto px-6 lg:px-8">
            <div className="text-center mb-12">
              <h2 className="text-3xl md:text-4xl font-semibold tracking-tight mb-6">
                Our Values
              </h2>
              <p className="text-lg text-muted-foreground max-w-3xl mx-auto leading-relaxed">
                The principles that guide everything we do
              </p>
            </div>
            <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
              {values.map((value, index) => {
                const Icon = value.icon;
                return (
                  <Card key={index} data-testid={`value-card-${index}`} className="hover-elevate">
                    <CardContent className="p-6">
                      <Icon className="h-12 w-12 text-primary mb-4" />
                      <h3 className="text-xl font-semibold mb-3">{value.title}</h3>
                      <p className="text-muted-foreground leading-relaxed">
                        {value.description}
                      </p>
                    </CardContent>
                  </Card>
                );
              })}
            </div>
          </div>
        </section>

        <section className="py-16 md:py-24 bg-background">
          <div className="max-w-7xl mx-auto px-6 lg:px-8">
            <div className="text-center">
              <h2 className="text-3xl md:text-4xl font-semibold tracking-tight mb-6">
                Why Choose TavlidaSoft?
              </h2>
              <p className="text-lg text-muted-foreground max-w-3xl mx-auto mb-10 leading-relaxed">
                We combine deep technical expertise with a commitment to understanding your business.
                Our team doesn't just build software—we become your technology partner, invested in
                your success.
              </p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <Button size="lg" onClick={handleContactClick} data-testid="button-start-project">
                  Start Your Project
                </Button>
                <Button size="lg" variant="outline" asChild data-testid="button-view-solutions">
                  <Link href="/">View Our Solutions</Link>
                </Button>
              </div>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
}
