import { Brain, ShoppingBasket, Users, BarChart3, Leaf, Clock } from "lucide-react";
import { Card } from "@/components/ui/card";

const features = [
  { icon: Brain, title: "AI Meal Planner", desc: "Personalized weekly menus tailored to each family member's needs and goals." },
  { icon: ShoppingBasket, title: "Smart Grocery Lists", desc: "Categorized shopping lists generated automatically from your meal plan." },
  { icon: Users, title: "Family Profiles", desc: "Track preferences, allergies, and goals for every member of your household." },
  { icon: BarChart3, title: "Nutrition Insights", desc: "Daily and weekly breakdowns of calories, protein, and balance — at a glance." },
  { icon: Leaf, title: "Diet Friendly", desc: "Vegetarian, vegan, omnivore — meals adapt to whatever you eat." },
  { icon: Clock, title: "Save Hours Weekly", desc: "Spend minutes planning instead of hours debating dinner every night." },
];

export const Features = () => (
  <section id="features" className="container py-24">
    <div className="max-w-2xl mx-auto text-center mb-16">
      <span className="text-sm font-medium text-primary uppercase tracking-wider">Features</span>
      <h2 className="font-display text-4xl md:text-5xl font-semibold mt-3 text-balance">Everything your kitchen needs, in one calm app.</h2>
    </div>
    <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-5">
      {features.map(f => (
        <Card key={f.title} className="group p-7 rounded-2xl border-border/60 bg-card hover:shadow-elegant transition-smooth hover:-translate-y-1">
          <div className="w-12 h-12 rounded-xl bg-secondary grid place-items-center mb-5 group-hover:bg-gradient-primary transition-smooth">
            <f.icon className="w-5 h-5 text-primary group-hover:text-primary-foreground transition-smooth" />
          </div>
          <h3 className="text-lg font-semibold mb-2">{f.title}</h3>
          <p className="text-sm text-muted-foreground leading-relaxed">{f.desc}</p>
        </Card>
      ))}
    </div>
  </section>
);
