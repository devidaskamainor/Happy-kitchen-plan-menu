import { Link } from "react-router-dom";
import { ArrowRight, Sparkles } from "lucide-react";
import { Button } from "@/components/ui/button";
import { DashboardPreview } from "@/components/DashboardPreview";
import heroImg from "@/assets/hero-mealplanner.png";

export const Hero = () => (
  <section className="relative overflow-hidden bg-gradient-hero">
    <div className="absolute inset-0 opacity-[0.04] pointer-events-none"
      style={{ backgroundImage: "radial-gradient(hsl(var(--primary)) 1px, transparent 1px)", backgroundSize: "24px 24px" }} />
    <div className="container relative grid lg:grid-cols-2 gap-12 lg:gap-16 items-center py-20 lg:py-28">
      <div className="animate-fade-up">
        <span className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-secondary/80 border border-border text-xs font-medium text-primary mb-6">
          <Sparkles className="w-3.5 h-3.5" /> AI-powered family nutrition
        </span>
        <h1 className="font-display text-5xl md:text-6xl lg:text-7xl font-semibold leading-[1.05] text-balance mb-6">
          Smart meals for your family,
          <span className="block italic text-primary">planned in seconds.</span>
        </h1>
        <p className="text-lg text-muted-foreground max-w-xl text-balance mb-8">
          Stop the daily "what's for dinner?" debate. NutriNest AI builds weekly meal plans, balances nutrition for every family member, and writes your grocery list — automatically.
        </p>
        <div className="flex flex-wrap gap-3">
          <Link to="/auth?mode=signup">
            <Button variant="hero" size="xl">
              Generate Meal Plan <ArrowRight className="w-5 h-5" />
            </Button>
          </Link>
          <a href="#how">
            <Button variant="outline" size="xl">See how it works</Button>
          </a>
        </div>
        <div className="mt-10 flex items-center gap-6 text-sm text-muted-foreground">
          <div className="flex -space-x-2">
            {[1,2,3,4].map(i => (
              <div key={i} className="w-8 h-8 rounded-full border-2 border-background bg-gradient-to-br from-primary to-primary-glow" />
            ))}
          </div>
          <span><span className="font-semibold text-foreground">12,400+</span> families plan with us</span>
        </div>
      </div>

      <div className="relative animate-fade-up" style={{ animationDelay: "150ms" }}>
        <div className="relative rounded-3xl overflow-hidden shadow-elegant max-w-xl mx-auto">
          <img src={heroImg} alt="NutriNest AI meal planner on a tablet surrounded by fresh ingredients" className="w-full h-auto object-cover" width={1376} height={768} />
        </div>
        <div className="absolute -bottom-6 -left-6 md:-left-12 w-72 md:w-80 animate-float">
          <DashboardPreview />
        </div>
      </div>
    </div>
  </section>
);
