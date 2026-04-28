import { Card } from "@/components/ui/card";
import { Sparkles, Sun, Salad, Flame } from "lucide-react";

export const DashboardPreview = () => (
  <Card className="relative overflow-hidden rounded-2xl border-border/60 bg-card/80 backdrop-blur shadow-elegant p-5 md:p-6">
    <div className="flex items-center justify-between mb-4">
      <div className="flex items-center gap-2">
        <span className="w-2.5 h-2.5 rounded-full bg-destructive/60" />
        <span className="w-2.5 h-2.5 rounded-full bg-accent/70" />
        <span className="w-2.5 h-2.5 rounded-full bg-primary/60" />
      </div>
      <span className="text-xs text-muted-foreground font-medium">This week's plan</span>
    </div>

    <div className="grid grid-cols-3 gap-3 mb-4">
      <div className="rounded-xl bg-gradient-primary p-4 text-primary-foreground">
        <Flame className="w-4 h-4 mb-2 opacity-80" />
        <div className="text-2xl font-display font-semibold">1,840</div>
        <div className="text-xs opacity-80">avg kcal/day</div>
      </div>
      <div className="rounded-xl bg-secondary p-4">
        <Salad className="w-4 h-4 mb-2 text-primary" />
        <div className="text-2xl font-display font-semibold">21</div>
        <div className="text-xs text-muted-foreground">meals planned</div>
      </div>
      <div className="rounded-xl bg-gradient-warm p-4 text-accent-foreground">
        <Sparkles className="w-4 h-4 mb-2 opacity-80" />
        <div className="text-2xl font-display font-semibold">98%</div>
        <div className="text-xs opacity-80">family match</div>
      </div>
    </div>

    <div className="space-y-2">
      {[
        { day: "Mon", meal: "Mediterranean Bowl", kcal: 540 },
        { day: "Tue", meal: "Herb Roasted Chicken", kcal: 620 },
        { day: "Wed", meal: "Lentil Stew", kcal: 480 },
      ].map((m) => (
        <div key={m.day} className="flex items-center justify-between p-3 rounded-xl bg-secondary/60 hover:bg-secondary transition-smooth">
          <div className="flex items-center gap-3">
            <span className="w-9 h-9 grid place-items-center rounded-lg bg-background text-xs font-semibold text-primary">{m.day}</span>
            <div>
              <div className="text-sm font-medium">{m.meal}</div>
              <div className="text-xs text-muted-foreground">Lunch · Family-friendly</div>
            </div>
          </div>
          <span className="text-xs text-muted-foreground tabular-nums">{m.kcal} kcal</span>
        </div>
      ))}
    </div>

    <div className="absolute -bottom-8 -right-8 w-40 h-40 rounded-full bg-primary/10 blur-3xl" />
    <div className="absolute -top-8 -left-8 w-32 h-32 rounded-full bg-accent/10 blur-3xl" />
  </Card>
);
