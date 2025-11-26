import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Code, Cloud, Workflow, Shield, Database, Zap, ExternalLink } from "lucide-react";
import fifaWorldCup26Image from "@assets/image_1764150908089.png";
import eventsWorldImage from "@assets/image_1764149359033.png";
import finnOrbitImage from "@assets/image_1764149609780.png";
import electionInfoImage from "@assets/image_1764149752374.png";

const solutions = [
  {
    icon: Code,
    title: "Custom Software Development",
    description: "Tailored applications built to your exact specifications, leveraging the latest technologies and best practices.",
  },
  {
    icon: Cloud,
    title: "Cloud Solutions",
    description: "Scalable cloud infrastructure and migration services to modernize your business operations.",
  },
  {
    icon: Workflow,
    title: "Process Automation",
    description: "Streamline workflows and boost productivity with intelligent automation solutions.",
  },
  {
    icon: Shield,
    title: "Cybersecurity",
    description: "Comprehensive security solutions to protect your data and ensure compliance.",
  },
  {
    icon: Database,
    title: "Data Analytics",
    description: "Transform raw data into actionable insights with advanced analytics and visualization.",
  },
  {
    icon: Zap,
    title: "Digital Transformation",
    description: "End-to-end digital transformation strategies to keep you ahead of the competition.",
  },
];

export default function Solutions() {
  return (
    <section id="solutions" className="py-20 md:py-32 bg-background">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-semibold tracking-tight mb-4">
            Our Solutions
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Comprehensive software solutions designed to address your unique business challenges
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-8 mb-16">
          <a 
            href="https://worldcup26.fans/" 
            target="_blank" 
            rel="noopener noreferrer"
            className="block group"
            data-testid="link-fifa-world-cup-26"
          >
            <Card className="overflow-hidden hover-elevate h-full rounded-none">
              <div className="relative aspect-video">
                <img 
                  src={fifaWorldCup26Image} 
                  alt="FIFA World Cup 26 Fan Community Website"
                  className="w-full h-full object-cover object-top"
                />
              </div>
              <div className="p-6">
                <div className="inline-flex items-center gap-2 text-sm text-primary font-medium mb-3">
                  <span className="bg-primary/10 px-3 py-1 rounded-full">Featured Project</span>
                </div>
                <h3 className="text-xl font-semibold tracking-tight mb-3 group-hover:text-primary transition-colors">
                  FIFA World Cup 26
                </h3>
                <p className="text-muted-foreground text-sm leading-relaxed mb-4">
                  The ultimate fan community platform for the 2026 FIFA World Cup. Connect with fans worldwide.
                </p>
                <div className="inline-flex items-center gap-2 text-primary font-medium group-hover:gap-3 transition-all">
                  <span>Visit Website</span>
                  <ExternalLink className="h-4 w-4" />
                </div>
              </div>
            </Card>
          </a>

          <a 
            href="https://fanoftheworld.com/" 
            target="_blank" 
            rel="noopener noreferrer"
            className="block group"
            data-testid="link-events-world"
          >
            <Card className="overflow-hidden hover-elevate h-full rounded-none">
              <div className="relative aspect-video">
                <img 
                  src={eventsWorldImage} 
                  alt="EventsWorld - Discover Events Worldwide"
                  className="w-full h-full object-cover object-top"
                />
              </div>
              <div className="p-6">
                <div className="inline-flex items-center gap-2 text-sm text-primary font-medium mb-3">
                  <span className="bg-primary/10 px-3 py-1 rounded-full">Featured Project</span>
                </div>
                <h3 className="text-xl font-semibold tracking-tight mb-3 group-hover:text-primary transition-colors">
                  EventsWorld
                </h3>
                <p className="text-muted-foreground text-sm leading-relaxed mb-4">
                  Discover concerts, sports, festivals, and theater events happening around the globe.
                </p>
                <div className="inline-flex items-center gap-2 text-primary font-medium group-hover:gap-3 transition-all">
                  <span>Visit Website</span>
                  <ExternalLink className="h-4 w-4" />
                </div>
              </div>
            </Card>
          </a>

          <a 
            href="https://invest-sage-rliao3091.replit.app/" 
            target="_blank" 
            rel="noopener noreferrer"
            className="block group"
            data-testid="link-finn-orbit"
          >
            <Card className="overflow-hidden hover-elevate h-full rounded-none">
              <div className="relative aspect-video">
                <img 
                  src={finnOrbitImage} 
                  alt="FinnOrbit - Investment Portfolio Tracker"
                  className="w-full h-full object-cover object-top"
                />
              </div>
              <div className="p-6">
                <div className="inline-flex items-center gap-2 text-sm text-primary font-medium mb-3">
                  <span className="bg-primary/10 px-3 py-1 rounded-full">Featured Project</span>
                </div>
                <h3 className="text-xl font-semibold tracking-tight mb-3 group-hover:text-primary transition-colors">
                  FinnOrbit
                </h3>
                <p className="text-muted-foreground text-sm leading-relaxed mb-4">
                  Track your investment portfolio performance vs S&P 500. Real-time analytics and insights.
                </p>
                <div className="inline-flex items-center gap-2 text-primary font-medium group-hover:gap-3 transition-all">
                  <span>Visit Website</span>
                  <ExternalLink className="h-4 w-4" />
                </div>
              </div>
            </Card>
          </a>

          <a 
            href="https://geo-civics-2026-rliao3091.replit.app/" 
            target="_blank" 
            rel="noopener noreferrer"
            className="block group"
            data-testid="link-election-info"
          >
            <Card className="overflow-hidden hover-elevate h-full rounded-none">
              <div className="relative aspect-video">
                <img 
                  src={electionInfoImage} 
                  alt="2026 Election Info - Know Your Candidates"
                  className="w-full h-full object-cover object-top"
                />
              </div>
              <div className="p-6">
                <div className="inline-flex items-center gap-2 text-sm text-primary font-medium mb-3">
                  <span className="bg-primary/10 px-3 py-1 rounded-full">Featured Project</span>
                </div>
                <h3 className="text-xl font-semibold tracking-tight mb-3 group-hover:text-primary transition-colors">
                  2026 Election Info
                </h3>
                <p className="text-muted-foreground text-sm leading-relaxed mb-4">
                  Know your candidates. Comprehensive election information to help voters make informed decisions.
                </p>
                <div className="inline-flex items-center gap-2 text-primary font-medium group-hover:gap-3 transition-all">
                  <span>Visit Website</span>
                  <ExternalLink className="h-4 w-4" />
                </div>
              </div>
            </Card>
          </a>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {solutions.map((solution, index) => {
            const Icon = solution.icon;
            return (
              <Card
                key={index}
                className="hover-elevate active-elevate-2 transition-all cursor-pointer"
                data-testid={`card-solution-${index}`}
              >
                <CardHeader>
                  <div className="w-12 h-12 rounded-md bg-primary/10 flex items-center justify-center mb-4">
                    <Icon className="h-6 w-6 text-primary" />
                  </div>
                  <CardTitle className="text-xl">{solution.title}</CardTitle>
                </CardHeader>
                <CardContent>
                  <CardDescription className="text-base leading-relaxed">
                    {solution.description}
                  </CardDescription>
                </CardContent>
              </Card>
            );
          })}
        </div>
      </div>
    </section>
  );
}
