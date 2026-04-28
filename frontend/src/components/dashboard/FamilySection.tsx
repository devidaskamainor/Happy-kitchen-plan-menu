import { useState } from "react";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger, DialogFooter } from "@/components/ui/dialog";
import { Plus, Trash2, Pencil } from "lucide-react";
import type { FamilyMember, DietaryPref } from "@/lib/mockData";
import { toast } from "sonner";

interface Props { family: FamilyMember[]; setFamily: React.Dispatch<React.SetStateAction<FamilyMember[]>>; }

const empty: Omit<FamilyMember, "id"> = { name: "", age: 30, dietary: "Veg", allergies: [], goal: "" };

export const FamilySection = ({ family, setFamily }: Props) => {
  const [open, setOpen] = useState(false);
  const [editingId, setEditingId] = useState<string | null>(null);
  const [draft, setDraft] = useState<Omit<FamilyMember, "id">>(empty);
  const [allergyText, setAllergyText] = useState("");

  const openNew = () => { setDraft(empty); setAllergyText(""); setEditingId(null); setOpen(true); };
  const openEdit = (m: FamilyMember) => {
    setDraft({ name: m.name, age: m.age, dietary: m.dietary, allergies: m.allergies, goal: m.goal });
    setAllergyText(m.allergies.join(", "));
    setEditingId(m.id); setOpen(true);
  };

  const save = () => {
    if (!draft.name.trim()) { toast.error("Name is required"); return; }
    const allergies = allergyText.split(",").map(s => s.trim()).filter(Boolean);
    if (editingId) {
      setFamily(f => f.map(m => m.id === editingId ? { ...m, ...draft, allergies } : m));
      toast.success("Family member updated");
    } else {
      setFamily(f => [...f, { ...draft, allergies, id: crypto.randomUUID() }]);
      toast.success("Family member added");
    }
    setOpen(false);
  };

  const remove = (id: string) => {
    setFamily(f => f.filter(m => m.id !== id));
    toast.success("Removed");
  };

  return (
    <div className="space-y-8 animate-fade-up">
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <h1 className="font-display text-3xl md:text-4xl font-semibold">Your family</h1>
          <p className="text-muted-foreground mt-1">Manage preferences, allergies, and goals.</p>
        </div>
        <Dialog open={open} onOpenChange={setOpen}>
          <DialogTrigger asChild>
            <Button variant="hero" onClick={openNew}><Plus className="w-4 h-4" /> Add member</Button>
          </DialogTrigger>
          <DialogContent>
            <DialogHeader><DialogTitle>{editingId ? "Edit member" : "Add family member"}</DialogTitle></DialogHeader>
            <div className="space-y-4">
              <div className="space-y-2"><Label>Name</Label><Input value={draft.name} onChange={e => setDraft({...draft, name: e.target.value})} /></div>
              <div className="grid grid-cols-2 gap-3">
                <div className="space-y-2"><Label>Age</Label><Input type="number" value={draft.age} onChange={e => setDraft({...draft, age: +e.target.value})} /></div>
                <div className="space-y-2">
                  <Label>Diet</Label>
                  <Select value={draft.dietary} onValueChange={(v) => setDraft({...draft, dietary: v as DietaryPref})}>
                    <SelectTrigger><SelectValue /></SelectTrigger>
                    <SelectContent>
                      <SelectItem value="Veg">Vegetarian</SelectItem>
                      <SelectItem value="Non-Veg">Non-Vegetarian</SelectItem>
                      <SelectItem value="Vegan">Vegan</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
              </div>
              <div className="space-y-2"><Label>Allergies (comma separated)</Label><Input value={allergyText} onChange={e => setAllergyText(e.target.value)} placeholder="Peanuts, Dairy" /></div>
              <div className="space-y-2"><Label>Goal</Label><Input value={draft.goal} onChange={e => setDraft({...draft, goal: e.target.value})} placeholder="Build muscle, lose weight…" /></div>
            </div>
            <DialogFooter>
              <Button variant="outline" onClick={() => setOpen(false)}>Cancel</Button>
              <Button variant="hero" onClick={save}>Save</Button>
            </DialogFooter>
          </DialogContent>
        </Dialog>
      </div>

      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
        {family.map(m => (
          <Card key={m.id} className="p-6 rounded-2xl border-border/60 hover:shadow-soft transition-smooth">
            <div className="flex items-start justify-between mb-4">
              <div className="flex items-center gap-3">
                <div className="w-12 h-12 rounded-full bg-gradient-primary text-primary-foreground grid place-items-center font-display text-lg font-semibold">
                  {m.name[0]}
                </div>
                <div>
                  <div className="font-semibold">{m.name}</div>
                  <div className="text-xs text-muted-foreground">{m.age} years · {m.dietary}</div>
                </div>
              </div>
              <div className="flex gap-1">
                <Button variant="ghost" size="icon" onClick={() => openEdit(m)}><Pencil className="w-4 h-4" /></Button>
                <Button variant="ghost" size="icon" onClick={() => remove(m.id)}><Trash2 className="w-4 h-4" /></Button>
              </div>
            </div>
            <div className="space-y-2 text-sm">
              <div><span className="text-muted-foreground">Goal:</span> {m.goal || "—"}</div>
              <div className="flex flex-wrap gap-1.5 pt-1">
                {m.allergies.length === 0 ? (
                  <span className="text-xs text-muted-foreground">No allergies</span>
                ) : m.allergies.map(a => (
                  <span key={a} className="px-2 py-0.5 rounded-full bg-accent/15 text-accent text-xs font-medium">{a}</span>
                ))}
              </div>
            </div>
          </Card>
        ))}
      </div>
    </div>
  );
};
