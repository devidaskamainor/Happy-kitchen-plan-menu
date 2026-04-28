import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Flame, Beef, Users, CalendarDays, Sparkles, ArrowRight } from "lucide-react";
import { Link } from "react-router-dom";
import { nutritionSummary, type DayPlan, type FamilyMember } from "@/lib/mockData";

interface Props { plan: DayPlan[]; family: FamilyMember[]; onRegenerate: () => void; }

export const OverviewSection = ({ plan, family, onRegenerate }: Props) => {
  const n = nutritionSummary(plan);
  const today = plan[new Date().getDay() === 0 ? 6 : new Date().getDay() - 1] ?? plan[0];

  const stats = [
    { icon: Flame, label: "Avg calories/day", value: n.dailyCal, accent: "bg-gradient-primary text-primary-foreground" },
    { icon: Beef, label: "Avg protein/day", value: `${n.dailyProtein}g`, accent: "bg-gradient-warm text-accent-foreground" },
    { icon: Users, label: "Family members", value: family.length, accent: "bg-secondary" },
    { icon: CalendarDays, label: "Meals planned", value: plan.length * 3, accent: "bg-secondary" },
  ];

  return (
    <div className="space-y-8 animate-fade-up">
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <h1 className="font-display text-3xl md:text-4xl font-semibold">Hello there 👋</h1>
          <p className="text-muted-foreground mt-1">Here's your family's nutrition at a glance.</p>
        </div>
        <Button variant="hero" onClick={onRegenerate}>
          <Sparkles className="w-4 h-4" /> Generate new plan
        </Button>
      </div>

      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        {stats.map(s => (
          <Card key={s.label} className={`p-5 rounded-2xl border-border/60 ${s.accent}`}>
            <s.icon className="w-5 h-5 mb-3 opacity-80" />
            <div className="font-display text-3xl font-semibold">{s.value}</div>
            <div className="text-xs opacity-80 mt-1">{s.label}</div>
          </Card>
        ))}
      </div>

      <div className="grid lg:grid-cols-3 gap-5">
        <Card className="lg:col-span-2 p-6 rounded-2xl border-border/60">
          <div className="flex items-center justify-between mb-5">
            <h2 className="font-display text-xl font-semibold">Today — {today.day}</h2>
            <Link to="/dashboard/meals" className="text-sm text-primary hover:underline inline-flex items-center gap-1">
              See full week <ArrowRight className="w-3.5 h-3.5" />
            </Link>
          </div>
          <div className="space-y-3">
            {today.meals.map(m => (
              <div key={m.name} className="flex items-center justify-between p-4 rounded-xl bg-secondary/60 hover:bg-secondary transition-smooth">
                <div>
                  <div className="text-xs text-primary font-medium">{m.type}</div>
                  <div className="font-medium mt-0.5">{m.name}</div>
                </div>
                <div className="text-right text-sm tabular-nums">
                  <div className="font-semibold">{m.calories} kcal</div>
                  <div className="text-xs text-muted-foreground">{m.protein}g protein</div>
                </div>
              </div>
            ))}
          </div>
        </Card>

        <Card className="p-6 rounded-2xl border-border/60 bg-gradient-soft">
          <h2 className="font-display text-xl font-semibold mb-4">Your family</h2>
          <div className="space-y-3">
            {family.slice(0, 4).map(m => (
              <div key={m.id} className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-full bg-gradient-primary text-primary-foreground grid place-items-center font-semibold">
                  {m.name[0]}
                </div>
                <div className="flex-1 min-w-0">
                  <div className="font-medium truncate">{m.name}</div>
                  <div className="text-xs text-muted-foreground truncate">{m.dietary} · {m.goal}</div>
                </div>
              </div>
            ))}
          </div>
          <Link to="/dashboard/family" className="text-sm text-primary hover:underline mt-5 inline-flex items-center gap-1">
            Manage family <ArrowRight className="w-3.5 h-3.5" />
          </Link>
        </Card>
      </div>
    </div>
  );
};
