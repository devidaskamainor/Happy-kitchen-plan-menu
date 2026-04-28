import { Card } from "@/components/ui/card";
import {
  ResponsiveContainer, BarChart, Bar, XAxis, YAxis, Tooltip, CartesianGrid,
  PieChart, Pie, Cell, Legend, LineChart, Line,
} from "recharts";
import { dailyNutrition, macroBreakdown, nutritionSummary, type DayPlan } from "@/lib/mockData";
import { Flame, Beef, Wheat, Droplet } from "lucide-react";

interface Props { plan: DayPlan[]; }

export const NutritionSection = ({ plan }: Props) => {
  const daily = dailyNutrition(plan);
  const macros = macroBreakdown(plan);
  const n = nutritionSummary(plan);

  const stats = [
    { icon: Flame, label: "Avg calories / day", value: `${n.dailyCal}` },
    { icon: Beef, label: "Avg protein / day", value: `${n.dailyProtein}g` },
    { icon: Wheat, label: "Total carbs (week)", value: `${macros[1].value}g` },
    { icon: Droplet, label: "Total fat (week)", value: `${macros[2].value}g` },
  ];

  return (
    <div className="space-y-8 animate-fade-up">
      <div>
        <h1 className="font-display text-3xl md:text-4xl font-semibold">Nutrition insights</h1>
        <p className="text-muted-foreground mt-1">A clear picture of how your week balances out.</p>
      </div>

      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        {stats.map(s => (
          <Card key={s.label} className="p-5 rounded-2xl border-border/60">
            <s.icon className="w-5 h-5 mb-3 text-primary" />
            <div className="font-display text-2xl font-semibold">{s.value}</div>
            <div className="text-xs text-muted-foreground mt-1">{s.label}</div>
          </Card>
        ))}
      </div>

      <div className="grid lg:grid-cols-3 gap-5">
        <Card className="lg:col-span-2 p-6 rounded-2xl border-border/60">
          <h2 className="font-display text-lg font-semibold mb-1">Calories per day</h2>
          <p className="text-xs text-muted-foreground mb-5">Total daily calories across all meals</p>
          <div className="h-72">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={daily}>
                <CartesianGrid strokeDasharray="3 3" stroke="hsl(var(--border))" />
                <XAxis dataKey="day" stroke="hsl(var(--muted-foreground))" fontSize={12} />
                <YAxis stroke="hsl(var(--muted-foreground))" fontSize={12} />
                <Tooltip
                  contentStyle={{ background: "hsl(var(--popover))", border: "1px solid hsl(var(--border))", borderRadius: 12 }}
                  labelStyle={{ color: "hsl(var(--foreground))" }}
                />
                <Bar dataKey="calories" fill="hsl(var(--primary))" radius={[8, 8, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </Card>

        <Card className="p-6 rounded-2xl border-border/60">
          <h2 className="font-display text-lg font-semibold mb-1">Macro breakdown</h2>
          <p className="text-xs text-muted-foreground mb-5">Approximate weekly macros</p>
          <div className="h-72">
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie data={macros} dataKey="value" nameKey="name" innerRadius={50} outerRadius={90} paddingAngle={3}>
                  {macros.map(m => <Cell key={m.name} fill={m.color} />)}
                </Pie>
                <Tooltip
                  contentStyle={{ background: "hsl(var(--popover))", border: "1px solid hsl(var(--border))", borderRadius: 12 }}
                />
                <Legend wrapperStyle={{ fontSize: 12 }} />
              </PieChart>
            </ResponsiveContainer>
          </div>
        </Card>

        <Card className="lg:col-span-3 p-6 rounded-2xl border-border/60">
          <h2 className="font-display text-lg font-semibold mb-1">Protein trend</h2>
          <p className="text-xs text-muted-foreground mb-5">Daily protein (grams) across the week</p>
          <div className="h-64">
            <ResponsiveContainer width="100%" height="100%">
              <LineChart data={daily}>
                <CartesianGrid strokeDasharray="3 3" stroke="hsl(var(--border))" />
                <XAxis dataKey="day" stroke="hsl(var(--muted-foreground))" fontSize={12} />
                <YAxis stroke="hsl(var(--muted-foreground))" fontSize={12} />
                <Tooltip
                  contentStyle={{ background: "hsl(var(--popover))", border: "1px solid hsl(var(--border))", borderRadius: 12 }}
                />
                <Line type="monotone" dataKey="protein" stroke="hsl(var(--accent))" strokeWidth={3} dot={{ r: 4, fill: "hsl(var(--accent))" }} />
              </LineChart>
            </ResponsiveContainer>
          </div>
        </Card>
      </div>
    </div>
  );
};
