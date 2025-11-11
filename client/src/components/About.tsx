import { ArrowRight } from "lucide-react";
import { useLocation } from "wouter";

export default function About() {
  const [, setLocation] = useLocation();
  
  const handleAboutClick = () => {
    setLocation("/about");
    setTimeout(() => {
      window.scrollTo({ top: 0, behavior: "smooth" });
    }, 100);
  };
  
  return (
    <section id="about" className="py-20 md:py-32 bg-background">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        <div className="text-center">
          <div className="flex items-center justify-center gap-3">
            <h2 className="text-3xl md:text-4xl font-semibold tracking-tight">
              About TavlidaSoft
            </h2>
            <button
              onClick={handleAboutClick}
              className="inline-flex items-center justify-center text-primary hover:text-primary/80 transition-colors cursor-pointer"
              data-testid="link-about-page"
            >
              <ArrowRight className="h-6 w-6" />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
