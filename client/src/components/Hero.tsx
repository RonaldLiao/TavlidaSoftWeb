import { Button } from "@/components/ui/button";
import { ArrowRight, Gamepad2 } from "lucide-react";
import { useLocation } from "wouter";
import heroImage from "@assets/generated_images/Space_galaxy_stars_background_e3254e7b.png";

export default function Hero() {
  const [, setLocation] = useLocation();
  
  const handleScroll = (id: string) => {
    const element = document.querySelector(id);
    element?.scrollIntoView({ behavior: "smooth" });
  };
  
  const handleTavliClick = () => {
    setLocation("/about#our-story");
    setTimeout(() => {
      const element = document.querySelector("#our-story");
      element?.scrollIntoView({ behavior: "smooth" });
    }, 100);
  };

  return (
    <section className="relative min-h-[85vh] flex items-center justify-center overflow-hidden">
      <div className="absolute inset-0 z-0">
        <img
          src={heroImage}
          alt="Space background with stars and galaxy"
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-br from-black/70 via-black/60 to-black/70" />
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-6 lg:px-8 py-24 text-center">
        <h1 className="text-5xl md:text-6xl lg:text-7xl font-semibold tracking-tight text-white mb-6">
          Innovative Software Solutions
          <br />
          for Modern Business
        </h1>
        <p className="text-lg md:text-xl text-white/90 max-w-3xl mx-auto mb-12 leading-relaxed">
          Transform your business with cutting-edge technology. TavlidaSoft delivers
          custom software solutions that drive growth, efficiency, and innovation.
        </p>
        <div className="flex flex-col gap-6 md:gap-8 justify-center items-center">
          <div className="flex flex-col sm:flex-row gap-4 md:gap-6">
            <Button
              size="lg"
              onClick={() => handleScroll("#solutions")}
              className="text-base group"
              data-testid="button-explore-solutions"
            >
              Explore Solutions
              <ArrowRight className="ml-2 h-4 w-4 transition-transform group-hover:translate-x-1" />
            </Button>
            <Button
              size="lg"
              variant="outline"
              onClick={() => handleScroll("#contact")}
              className="text-base bg-white/10 backdrop-blur-md border-white/20 text-white hover:bg-white/20"
              data-testid="button-contact-us"
            >
              Contact Us
            </Button>
          </div>
          <button
            onClick={handleTavliClick}
            className="inline-flex items-center gap-2 text-white/80 hover:text-white transition-colors text-sm cursor-pointer"
            data-testid="link-tavli-game"
          >
            <span className="bg-primary p-2 rounded-md">
              <Gamepad2 className="h-4 w-4 text-primary-foreground" />
            </span>
            <span>play a game of tavli!</span>
          </button>
        </div>
      </div>
    </section>
  );
}
