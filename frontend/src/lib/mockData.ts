// Mock data — replace with backend calls (Supabase, etc.) when ready.
export type DietaryPref = "Veg" | "Non-Veg" | "Vegan";

export interface FamilyMember {
  id: string;
  name: string;
  age: number;
  dietary: DietaryPref;
  allergies: string[];
  goal: string;
}

export interface Meal {
  name: string;
  type: "Breakfast" | "Lunch" | "Dinner";
  calories: number;
  protein: number;
  ingredients: string[];
}

export interface DayPlan {
  day: string;
  meals: Meal[];
}

export const initialFamily: FamilyMember[] = [
  { id: "1", name: "Sarah", age: 38, dietary: "Veg", allergies: ["Peanuts"], goal: "Maintain weight" },
  { id: "2", name: "David", age: 40, dietary: "Non-Veg", allergies: [], goal: "Build muscle" },
  { id: "3", name: "Mia", age: 9, dietary: "Veg", allergies: ["Dairy"], goal: "Healthy growth" },
];

const sampleMeals: Meal[] = [
  { name: "Greek Yogurt Parfait", type: "Breakfast", calories: 320, protein: 18, ingredients: ["Greek yogurt", "Berries", "Granola", "Honey"] },
  { name: "Mediterranean Bowl", type: "Lunch", calories: 540, protein: 24, ingredients: ["Quinoa", "Chickpeas", "Cucumber", "Feta", "Olive oil"] },
  { name: "Herb Roasted Chicken", type: "Dinner", calories: 620, protein: 42, ingredients: ["Chicken breast", "Rosemary", "Sweet potato", "Asparagus"] },
  { name: "Avocado Toast", type: "Breakfast", calories: 380, protein: 14, ingredients: ["Sourdough", "Avocado", "Eggs", "Chili flakes"] },
  { name: "Lentil Stew", type: "Lunch", calories: 480, protein: 22, ingredients: ["Lentils", "Carrots", "Tomato", "Onion", "Spinach"] },
  { name: "Salmon & Greens", type: "Dinner", calories: 580, protein: 38, ingredients: ["Salmon", "Broccoli", "Brown rice", "Lemon"] },
  { name: "Oatmeal Bowl", type: "Breakfast", calories: 290, protein: 12, ingredients: ["Oats", "Banana", "Almond butter", "Cinnamon"] },
  { name: "Chickpea Wrap", type: "Lunch", calories: 510, protein: 20, ingredients: ["Whole wheat tortilla", "Chickpeas", "Hummus", "Lettuce"] },
  { name: "Veggie Stir Fry", type: "Dinner", calories: 460, protein: 18, ingredients: ["Tofu", "Bell peppers", "Snap peas", "Soy sauce", "Rice"] },
];

const days = ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday", "Sunday"];

export interface PlanPreferences {
  dietary?: DietaryPref | "Mixed";
  calorieTarget?: number; // per person per day
  avoidIngredients?: string[]; // lowercase tokens
  cuisines?: string[]; // free text tags, used as filter hints
  servings?: number;
}

function pickMeal(pool: Meal[], type: Meal["type"], seed: number, prefs: PlanPreferences): Meal {
  const filtered = pool.filter(m => {
    if (m.type !== type) return false;
    if (prefs.avoidIngredients?.length) {
      const lc = m.ingredients.map(i => i.toLowerCase());
      if (prefs.avoidIngredients.some(a => lc.some(i => i.includes(a)))) return false;
    }
    if (prefs.dietary === "Veg" || prefs.dietary === "Vegan") {
      const meat = ["chicken", "salmon", "beef", "pork", "fish"];
      if (m.ingredients.some(i => meat.some(x => i.toLowerCase().includes(x)))) return false;
    }
    if (prefs.dietary === "Vegan") {
      const dairy = ["yogurt", "feta", "egg", "honey", "cheese", "milk"];
      if (m.ingredients.some(i => dairy.some(x => i.toLowerCase().includes(x)))) return false;
    }
    return true;
  });
  const list = filtered.length ? filtered : pool.filter(m => m.type === type);
  return list[seed % list.length];
}

export function generateMealPlan(prefs: PlanPreferences = {}): DayPlan[] {
  const seed = Math.floor(Math.random() * 1000);
  return days.map((day, i) => ({
    day,
    meals: [
      pickMeal(sampleMeals, "Breakfast", seed + i, prefs),
      pickMeal(sampleMeals, "Lunch", seed + i * 2 + 1, prefs),
      pickMeal(sampleMeals, "Dinner", seed + i * 3 + 2, prefs),
    ],
  }));
}

export interface GroceryItem {
  name: string;
  category: string;
  count: number;
}

const categoryMap: Record<string, string> = {
  "Greek yogurt": "Dairy", "Feta": "Dairy", "Eggs": "Dairy",
  "Berries": "Produce", "Cucumber": "Produce", "Avocado": "Produce", "Banana": "Produce",
  "Carrots": "Produce", "Tomato": "Produce", "Spinach": "Produce", "Lettuce": "Produce",
  "Broccoli": "Produce", "Bell peppers": "Produce", "Snap peas": "Produce", "Sweet potato": "Produce",
  "Asparagus": "Produce", "Onion": "Produce", "Lemon": "Produce", "Rosemary": "Produce",
  "Chicken breast": "Meat & Fish", "Salmon": "Meat & Fish", "Tofu": "Meat & Fish",
  "Quinoa": "Pantry", "Chickpeas": "Pantry", "Lentils": "Pantry", "Brown rice": "Pantry",
  "Rice": "Pantry", "Oats": "Pantry", "Granola": "Pantry", "Honey": "Pantry",
  "Olive oil": "Pantry", "Almond butter": "Pantry", "Cinnamon": "Pantry", "Soy sauce": "Pantry",
  "Hummus": "Pantry", "Chili flakes": "Pantry",
  "Sourdough": "Bakery", "Whole wheat tortilla": "Bakery",
};

export function buildGroceryList(plan: DayPlan[]): GroceryItem[] {
  const counts: Record<string, number> = {};
  plan.forEach(d => d.meals.forEach(m => m.ingredients.forEach(ing => {
    counts[ing] = (counts[ing] || 0) + 1;
  })));
  return Object.entries(counts)
    .map(([name, count]) => ({ name, count, category: categoryMap[name] || "Other" }))
    .sort((a, b) => a.category.localeCompare(b.category) || a.name.localeCompare(b.name));
}

export function dailyNutrition(plan: DayPlan[]) {
  return plan.map(d => ({
    day: d.day.slice(0, 3),
    calories: d.meals.reduce((s, m) => s + m.calories, 0),
    protein: d.meals.reduce((s, m) => s + m.protein, 0),
  }));
}

export function macroBreakdown(plan: DayPlan[]) {
  // Approximate macros from calories/protein for chart purposes
  const totals = plan.reduce((acc, d) => {
    d.meals.forEach(m => {
      acc.protein += m.protein;
      acc.carbs += Math.round((m.calories * 0.5) / 4);
      acc.fat += Math.round((m.calories * 0.3) / 9);
    });
    return acc;
  }, { protein: 0, carbs: 0, fat: 0 });
  return [
    { name: "Protein", value: totals.protein, color: "hsl(var(--primary))" },
    { name: "Carbs", value: totals.carbs, color: "hsl(var(--accent))" },
    { name: "Fat", value: totals.fat, color: "hsl(var(--muted-foreground))" },
  ];
}

export function nutritionSummary(plan: DayPlan[]) {
  const totals = plan.reduce((acc, d) => {
    d.meals.forEach(m => { acc.calories += m.calories; acc.protein += m.protein; });
    return acc;
  }, { calories: 0, protein: 0 });
  const dailyCal = Math.round(totals.calories / 7);
  const dailyProtein = Math.round(totals.protein / 7);
  return { dailyCal, dailyProtein, weekCal: totals.calories, weekProtein: totals.protein };
}
