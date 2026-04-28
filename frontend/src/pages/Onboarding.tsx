import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Logo } from "@/components/Logo";
import { ArrowRight, ArrowLeft, Check, Plus, Trash2, Sparkles } from "lucide-react";
import { toast } from "sonner";
import type { DietaryPref, FamilyMember } from "@/lib/mockData";

const STEPS = ["Household", "Family", "Preferences", "Review"] as const;

const Onboarding = () => {
  const navigate = useNavigate();
  const [step, setStep] = useState(0);
  const [household, setHousehold] = useState({ name: "", size: 3 });
  const [members, setMembers] = useState<Omit<FamilyMember, "id">[]>([
    { name: "", age: 35, dietary: "Veg", allergies: [], goal: "Maintain weight" },
  ]);
  const [prefs, setPrefs] = useState({
    dietary: "Mixed" as DietaryPref | "Mixed",
    calorieTarget: 2000,
    avoid: "",
    cuisines: "Mediterranean, Asian",
  });

  const next = () => setStep(s => Math.min(s + 1, STEPS.length - 1));
  const back = () => setStep(s => Math.max(s - 1, 0));

  const addMember = () => setMembers(m => [...m, { name: "", age: 30, dietary: "Veg", allergies: [], goal: "" }]);
  const updateMember = (i: number, patch: Partial<Omit<FamilyMember, "id">>) =>
    setMembers(m => m.map((x, idx) => idx === i ? { ...x, ...patch } : x));
  const removeMember = (i: number) => setMembers(m => m.filter((_, idx) => idx !== i));

  const finish = () => {
    const family: FamilyMember[] = members
      .filter(m => m.name.trim())
      .map(m => ({ ...m, id: crypto.randomUUID() }));
    if (family.length === 0) { toast.error("Add at least one family member"); return; }

    localStorage.setItem("nn_onboarded", "1");
    localStorage.setItem("nn_household", JSON.stringify(household));
    localStorage.setItem("nn_family", JSON.stringify(family));
    localStorage.setItem("nn_prefs", JSON.stringify({
      dietary: prefs.dietary,
      calorieTarget: prefs.calorieTarget,
      avoidIngredients: prefs.avoid.split(",").map(s => s.trim().toLowerCase()).filter(Boolean),
      cuisines: prefs.cuisines.split(",").map(s => s.trim()).filter(Boolean),
      servings: family.length,
    }));
    toast.success("You're all set! Generating your first plan…");
    navigate("/dashboard");
  };

  return (
    <div className="min-h-screen bg-gradient-soft p-6 md:p-12 grid place-items-center">
      <div className="w-full max-w-2xl">
        <div className="flex items-center justify-between mb-8">
          <Logo />
          <span className="text-xs text-muted-foreground">Step {step + 1} of {STEPS.length}</span>
        </div>

        {/* Progress */}
        <div className="flex items-center gap-2 mb-8">
          {STEPS.map((label, i) => (
            <div key={label} className="flex-1 flex items-center gap-2">
              <div className={`h-1.5 flex-1 rounded-full transition-smooth ${i <= step ? "bg-primary" : "bg-secondary"}`} />
            </div>
          ))}
        </div>

        <Card className="p-6 md:p-8 rounded-2xl border-border/60 shadow-soft">
          <div className="mb-6">
            <h1 className="font-display text-2xl md:text-3xl font-semibold">
              {step === 0 && "Tell us about your household"}
              {step === 1 && "Who are you cooking for?"}
              {step === 2 && "Set your meal preferences"}
              {step === 3 && "All set — review your setup"}
            </h1>
            <p className="text-muted-foreground mt-1 text-sm">
              {step === 0 && "We'll personalize your kitchen experience."}
              {step === 1 && "Add each family member so we can balance nutrition."}
              {step === 2 && "We'll use this to tailor every meal we suggest."}
              {step === 3 && "You can always change these later in Settings."}
            </p>
          </div>

          {/* Step 0: Household */}
          {step === 0 && (
            <div className="space-y-4">
              <div className="space-y-2">
                <Label>Household name</Label>
                <Input value={household.name} onChange={e => setHousehold({ ...household, name: e.target.value })} placeholder="The Smiths" />
              </div>
              <div className="space-y-2">
                <Label>How many people are you planning for?</Label>
                <Input type="number" min={1} max={12} value={household.size} onChange={e => setHousehold({ ...household, size: +e.target.value })} />
              </div>
            </div>
          )}

          {/* Step 1: Family */}
          {step === 1 && (
            <div className="space-y-4">
              {members.map((m, i) => (
                <Card key={i} className="p-4 rounded-xl border-border/60 bg-secondary/30">
                  <div className="flex items-center justify-between mb-3">
                    <span className="text-xs font-medium text-muted-foreground">Member {i + 1}</span>
                    {members.length > 1 && (
                      <Button variant="ghost" size="icon" onClick={() => removeMember(i)}>
                        <Trash2 className="w-4 h-4" />
                      </Button>
                    )}
                  </div>
                  <div className="grid grid-cols-2 gap-3">
                    <div className="space-y-1.5 col-span-2">
                      <Label className="text-xs">Name</Label>
                      <Input value={m.name} onChange={e => updateMember(i, { name: e.target.value })} placeholder="Sarah" />
                    </div>
                    <div className="space-y-1.5">
                      <Label className="text-xs">Age</Label>
                      <Input type="number" value={m.age} onChange={e => updateMember(i, { age: +e.target.value })} />
                    </div>
                    <div className="space-y-1.5">
                      <Label className="text-xs">Diet</Label>
                      <Select value={m.dietary} onValueChange={(v) => updateMember(i, { dietary: v as DietaryPref })}>
                        <SelectTrigger><SelectValue /></SelectTrigger>
                        <SelectContent>
                          <SelectItem value="Veg">Vegetarian</SelectItem>
                          <SelectItem value="Non-Veg">Non-Vegetarian</SelectItem>
                          <SelectItem value="Vegan">Vegan</SelectItem>
                        </SelectContent>
                      </Select>
                    </div>
                    <div className="space-y-1.5 col-span-2">
                      <Label className="text-xs">Goal (optional)</Label>
                      <Input value={m.goal} onChange={e => updateMember(i, { goal: e.target.value })} placeholder="Build muscle, healthy growth…" />
                    </div>
                  </div>
                </Card>
              ))}
              <Button variant="outline" onClick={addMember} className="w-full">
                <Plus className="w-4 h-4" /> Add another member
              </Button>
            </div>
          )}

          {/* Step 2: Preferences */}
          {step === 2 && (
            <div className="space-y-4">
              <div className="space-y-2">
                <Label>Overall household diet</Label>
                <Select value={prefs.dietary} onValueChange={(v) => setPrefs({ ...prefs, dietary: v as typeof prefs.dietary })}>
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
                <Label>Calorie target per adult / day</Label>
                <Input type="number" value={prefs.calorieTarget} onChange={e => setPrefs({ ...prefs, calorieTarget: +e.target.value })} />
              </div>
              <div className="space-y-2">
                <Label>Ingredients to avoid</Label>
                <Input value={prefs.avoid} onChange={e => setPrefs({ ...prefs, avoid: e.target.value })} placeholder="peanuts, shellfish, dairy" />
              </div>
              <div className="space-y-2">
                <Label>Favorite cuisines</Label>
                <Input value={prefs.cuisines} onChange={e => setPrefs({ ...prefs, cuisines: e.target.value })} placeholder="Mediterranean, Asian, Italian" />
              </div>
            </div>
          )}

          {/* Step 3: Review */}
          {step === 3 && (
            <div className="space-y-4">
              <div className="p-4 rounded-xl bg-secondary/40">
                <div className="text-xs text-muted-foreground mb-1">Household</div>
                <div className="font-medium">{household.name || "Unnamed"} · {household.size} people</div>
              </div>
              <div className="p-4 rounded-xl bg-secondary/40">
                <div className="text-xs text-muted-foreground mb-2">Family ({members.filter(m => m.name).length})</div>
                <div className="space-y-1 text-sm">
                  {members.filter(m => m.name).map((m, i) => (
                    <div key={i}>· <span className="font-medium">{m.name}</span> — {m.dietary}, age {m.age}</div>
                  ))}
                </div>
              </div>
              <div className="p-4 rounded-xl bg-secondary/40">
                <div className="text-xs text-muted-foreground mb-1">Preferences</div>
                <div className="text-sm">{prefs.dietary} · {prefs.calorieTarget} kcal/day</div>
                {prefs.avoid && <div className="text-xs text-muted-foreground mt-1">Avoid: {prefs.avoid}</div>}
              </div>
            </div>
          )}

          <div className="flex items-center justify-between pt-8 mt-2">
            <Button variant="ghost" onClick={back} disabled={step === 0}>
              <ArrowLeft className="w-4 h-4" /> Back
            </Button>
            {step < STEPS.length - 1 ? (
              <Button variant="hero" onClick={next}>Next <ArrowRight className="w-4 h-4" /></Button>
            ) : (
              <Button variant="hero" onClick={finish}>
                <Sparkles className="w-4 h-4" /> Finish & generate plan
              </Button>
            )}
          </div>
        </Card>
      </div>
    </div>
  );
};

export default Onboarding;
