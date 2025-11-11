import { ArrowRight } from "lucide-react";
import { Link } from "wouter";

export default function About() {
  return (
    <section id="about" className="py-20 md:py-32 bg-background">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        <div className="text-center mb-12">
          <div className="flex items-center justify-center gap-3 mb-6">
            <h2 className="text-3xl md:text-4xl font-semibold tracking-tight">
              About TavlidaSoft
            </h2>
            <Link href="/about">
              <a className="inline-flex items-center justify-center text-primary hover:text-primary/80 transition-colors" data-testid="link-about-page">
                <ArrowRight className="h-6 w-6" />
              </a>
            </Link>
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
