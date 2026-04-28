import { useState } from "react";
import { Card } from "@/components/ui/card";
import { Checkbox } from "@/components/ui/checkbox";
import type { GroceryItem } from "@/lib/mockData";

export const GrocerySection = ({ items }: { items: GroceryItem[] }) => {
  const [checked, setChecked] = useState<Record<string, boolean>>({});

  const grouped = items.reduce<Record<string, GroceryItem[]>>((acc, it) => {
    (acc[it.category] ||= []).push(it);
    return acc;
  }, {});

  const total = items.length;
  const done = Object.values(checked).filter(Boolean).length;

  return (
    <div className="space-y-8 animate-fade-up">
      <div>
        <h1 className="font-display text-3xl md:text-4xl font-semibold">Grocery list</h1>
        <p className="text-muted-foreground mt-1">
          Built from your meal plan — <span className="text-foreground font-medium">{done}/{total}</span> items checked.
        </p>
      </div>

      <div className="grid gap-5 md:grid-cols-2 xl:grid-cols-3">
        {Object.entries(grouped).map(([cat, list]) => (
          <Card key={cat} className="p-6 rounded-2xl border-border/60">
            <div className="flex items-center justify-between mb-4">
              <h3 className="font-display text-lg font-semibold">{cat}</h3>
              <span className="text-xs text-muted-foreground">{list.length} items</span>
            </div>
            <ul className="space-y-2">
              {list.map(it => {
                const key = `${cat}-${it.name}`;
                const isChecked = !!checked[key];
                return (
                  <li key={key} className="flex items-center gap-3 p-2 -mx-2 rounded-lg hover:bg-secondary/60 transition-smooth">
                    <Checkbox
                      id={key}
                      checked={isChecked}
                      onCheckedChange={(v) => setChecked(c => ({ ...c, [key]: !!v }))}
                    />
                    <label htmlFor={key} className={`flex-1 cursor-pointer text-sm ${isChecked ? "line-through text-muted-foreground" : ""}`}>
                      {it.name}
                    </label>
                    <span className="text-xs text-muted-foreground tabular-nums">×{it.count}</span>
                  </li>
                );
              })}
            </ul>
          </Card>
        ))}
      </div>
    </div>
  );
};
