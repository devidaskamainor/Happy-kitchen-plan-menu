import { Check } from "lucide-react";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Link } from "react-router-dom";

const tiers = [
  {
    name: "Starter", price: "Free", desc: "Perfect to try it out.",
    features: ["1 family member", "3 meal plans/month", "Basic grocery list", "Nutrition summary"],
    cta: "Start free", variant: "outline" as const,
  },
  {
    name: "Family", price: "₹299", suffix: "/mo", desc: "For busy households.", featured: true,
    features: ["Unlimited family members", "Unlimited meal plans", "Smart grocery lists", "Allergy & goal tracking", "Dark mode & exports"],
    cta: "Start 14-day trial", variant: "hero" as const,
  },
  {
    name: "Pro Chef", price: "₹599", suffix: "/mo", desc: "For nutrition pros & coaches.",
    features: ["Everything in Family", "Multiple households", "Custom recipes", "Macro targeting", "Priority support"],
    cta: "Go pro", variant: "outline" as const,
  },
];

export const Pricing = () => (
  <section id="pricing" className="container py-24">
    <div className="max-w-2xl mx-auto text-center mb-16">
      <span className="text-sm font-medium text-primary uppercase tracking-wider">Pricing</span>
      <h2 className="font-display text-4xl md:text-5xl font-semibold mt-3 text-balance">Simple plans that grow with your family.</h2>
    </div>
    <div className="grid md:grid-cols-3 gap-5 max-w-5xl mx-auto">
      {tiers.map(t => (
        <Card key={t.name} className={`p-8 rounded-2xl transition-smooth ${t.featured ? "border-primary/40 shadow-elegant scale-[1.02] bg-card" : "border-border/60 bg-card hover:shadow-soft"}`}>
          {t.featured && <span className="inline-block px-2.5 py-1 rounded-full bg-gradient-warm text-accent-foreground text-xs font-medium mb-4">Most popular</span>}
          <h3 className="font-display text-2xl font-semibold">{t.name}</h3>
          <p className="text-sm text-muted-foreground mt-1 mb-5">{t.desc}</p>
          <div className="flex items-baseline gap-1 mb-6">
            <span className="font-display text-5xl font-semibold">{t.price}</span>
            {t.suffix && <span className="text-muted-foreground">{t.suffix}</span>}
          </div>
          <ul className="space-y-3 mb-8">
            {t.features.map(f => (
              <li key={f} className="flex items-start gap-2 text-sm">
                <Check className="w-4 h-4 text-primary mt-0.5 shrink-0" />
                <span>{f}</span>
              </li>
            ))}
          </ul>
          <Link to="/auth?mode=signup" className="block">
            <Button variant={t.variant} className="w-full" size="lg">{t.cta}</Button>
          </Link>
        </Card>
      ))}
    </div>
  </section>
);
