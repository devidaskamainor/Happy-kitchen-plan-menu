import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { ArrowRight } from "lucide-react";

export const CTA = () => (
  <section className="container py-24">
    <div className="relative overflow-hidden rounded-3xl bg-gradient-primary p-12 md:p-20 text-center shadow-elegant">
      <div className="absolute inset-0 opacity-10" style={{ backgroundImage: "radial-gradient(circle at 20% 30%, white 1px, transparent 1px), radial-gradient(circle at 80% 70%, white 1px, transparent 1px)", backgroundSize: "60px 60px" }} />
      <div className="relative">
        <h2 className="font-display text-4xl md:text-5xl font-semibold text-primary-foreground text-balance max-w-2xl mx-auto">
          Reclaim your evenings. Start with one tap.
        </h2>
        <p className="text-primary-foreground/80 mt-4 max-w-xl mx-auto">
          Join thousands of families eating better, shopping smarter, and stressing less.
        </p>
        <Link to="/auth?mode=signup" className="inline-block mt-8">
          <Button variant="warm" size="xl">
            Generate your first plan <ArrowRight className="w-5 h-5" />
          </Button>
        </Link>
      </div>
    </div>
  </section>
);
