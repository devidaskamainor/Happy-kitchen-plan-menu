import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger, DialogFooter, DialogDescription } from "@/components/ui/dialog";
import { Sparkles } from "lucide-react";
import type { PlanPreferences, DietaryPref } from "@/lib/mockData";

interface Props {
  initial?: PlanPreferences;
  onGenerate: (prefs: PlanPreferences) => void;
  trigger?: React.ReactNode;
}

export const GenerateDialog = ({ initial, onGenerate, trigger }: Props) => {
  const [open, setOpen] = useState(false);
  const [dietary, setDietary] = useState<DietaryPref | "Mixed">((initial?.dietary as any) ?? "Mixed");
  const [calorieTarget, setCalorieTarget] = useState(initial?.calorieTarget ?? 2000);
  const [avoid, setAvoid] = useState((initial?.avoidIngredients ?? []).join(", "));
  const [cuisines, setCuisines] = useState((initial?.cuisines ?? []).join(", "));
  const [servings, setServings] = useState(initial?.servings ?? 4);

  const submit = () => {
    onGenerate({
      dietary,
      calorieTarget,
      avoidIngredients: avoid.split(",").map(s => s.trim().toLowerCase()).filter(Boolean),
      cuisines: cuisines.split(",").map(s => s.trim()).filter(Boolean),
      servings,
    });
    setOpen(false);
  };

  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogTrigger asChild>
        {trigger ?? (
          <Button variant="hero" size="sm"><Sparkles className="w-4 h-4" /> Generate plan</Button>
        )}
      </DialogTrigger>
      <DialogContent>
        <DialogHeader>
          <DialogTitle>Generate a meal plan</DialogTitle>
          <DialogDescription>Tell us what you want this week — we'll do the rest.</DialogDescription>
        </DialogHeader>
        <div className="space-y-4 py-2">
          <div className="grid grid-cols-2 gap-3">
            <div className="space-y-2">
              <Label>Diet</Label>
              <Select value={dietary} onValueChange={(v) => setDietary(v as any)}>
                <SelectTrigger><SelectValue /></SelectTrigger>
                <SelectContent>
                  <SelectItem value="Mixed">Mixed</SelectItem>
                  <SelectItem value="Veg">Vegetarian</SelectItem>
                  <SelectItem value="Non-Veg">Non-Vegetarian</SelectItem>
                  <SelectItem value="Vegan">Vegan</SelectItem>
                </SelectContent>
              </Select>
            </div>
            <div className="space-y-2">
              <Label>Servings</Label>
              <Input type="number" min={1} max={12} value={servings} onChange={e => setServings(+e.target.value)} />
            </div>
          </div>
          <div className="space-y-2">
            <Label>Calorie target / adult / day</Label>
            <Input type="number" value={calorieTarget} onChange={e => setCalorieTarget(+e.target.value)} />
          </div>
          <div className="space-y-2">
            <Label>Ingredients to avoid</Label>
            <Input value={avoid} onChange={e => setAvoid(e.target.value)} placeholder="peanuts, shellfish, dairy" />
          </div>
          <div className="space-y-2">
            <Label>Cuisines you love</Label>
            <Input value={cuisines} onChange={e => setCuisines(e.target.value)} placeholder="Mediterranean, Asian, Italian" />
          </div>
        </div>
        <DialogFooter>
          <Button variant="outline" onClick={() => setOpen(false)}>Cancel</Button>
          <Button variant="hero" onClick={submit}><Sparkles className="w-4 h-4" /> Generate</Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
};
