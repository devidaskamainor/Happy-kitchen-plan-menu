import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Sparkles } from "lucide-react";
import type { DayPlan } from "@/lib/mockData";

interface Props { plan: DayPlan[]; onRegenerate: () => void; }

export const MealPlanSection = ({ plan, onRegenerate }: Props) => (
  <div className="space-y-8 animate-fade-up">
    <div className="flex flex-wrap items-end justify-between gap-4">
      <div>
        <h1 className="font-display text-3xl md:text-4xl font-semibold">This week's meal plan</h1>
        <p className="text-muted-foreground mt-1">Tailored to your family's preferences and goals.</p>
      </div>
      <Button variant="hero" onClick={onRegenerate}><Sparkles className="w-4 h-4" /> Regenerate</Button>
    </div>

    <div className="grid gap-5 md:grid-cols-2 xl:grid-cols-3">
      {plan.map(day => (
        <Card key={day.day} className="p-5 rounded-2xl border-border/60 hover:shadow-elegant transition-smooth">
          <div className="flex items-center justify-between mb-4">
            <h3 className="font-display text-lg font-semibold">{day.day}</h3>
            <span className="text-xs text-muted-foreground tabular-nums">
              {day.meals.reduce((s, m) => s + m.calories, 0)} kcal
            </span>
          </div>
          <div className="space-y-3">
            {day.meals.map(m => (
              <div key={m.type} className="p-3 rounded-xl bg-secondary/60">
                <div className="flex items-center justify-between mb-1">
                  <span className="text-xs font-medium text-primary">{m.type}</span>
                  <span className="text-xs text-muted-foreground tabular-nums">{m.calories} kcal · {m.protein}g</span>
                </div>
                <div className="font-medium text-sm">{m.name}</div>
                <div className="text-xs text-muted-foreground mt-1 line-clamp-1">{m.ingredients.join(" · ")}</div>
              </div>
            ))}
          </div>
        </Card>
      ))}
    </div>
  </div>
);
