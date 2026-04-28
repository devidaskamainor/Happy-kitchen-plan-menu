import { useEffect, useState } from "react";
import { useNavigate, NavLink, Routes, Route, Navigate } from "react-router-dom";
import { LayoutDashboard, Users, ShoppingBasket, Sparkles, LogOut, BarChart3 } from "lucide-react";
import {
  Sidebar, SidebarContent, SidebarGroup, SidebarGroupContent, SidebarGroupLabel,
  SidebarMenu, SidebarMenuButton, SidebarMenuItem, SidebarProvider, SidebarTrigger, useSidebar,
} from "@/components/ui/sidebar";
import { Logo } from "@/components/Logo";
import { ThemeToggle } from "@/components/ThemeToggle";
import { Button } from "@/components/ui/button";
import { toast } from "sonner";
import {
  generateMealPlan, buildGroceryList, initialFamily,
  type DayPlan, type FamilyMember, type PlanPreferences,
} from "@/lib/mockData";
import { OverviewSection } from "@/components/dashboard/OverviewSection";
import { FamilySection } from "@/components/dashboard/FamilySection";
import { GrocerySection } from "@/components/dashboard/GrocerySection";
import { MealPlanSection } from "@/components/dashboard/MealPlanSection";
import { NutritionSection } from "@/components/dashboard/NutritionSection";
import { GenerateDialog } from "@/components/dashboard/GenerateDialog";

const items = [
  { title: "Overview", url: "/dashboard", icon: LayoutDashboard, end: true },
  { title: "Meal Plan", url: "/dashboard/meals", icon: Sparkles },
  { title: "Nutrition", url: "/dashboard/nutrition", icon: BarChart3 },
  { title: "Family", url: "/dashboard/family", icon: Users },
  { title: "Grocery", url: "/dashboard/grocery", icon: ShoppingBasket },
];

const AppSidebar = ({ onLogout }: { onLogout: () => void }) => {
  const { state } = useSidebar();
  const collapsed = state === "collapsed";
  return (
    <Sidebar collapsible="icon">
      <SidebarContent className="bg-sidebar">
        <div className="p-4 border-b border-sidebar-border">
          {collapsed ? (
            <div className="grid place-items-center w-9 h-9 rounded-xl bg-gradient-primary"><Sparkles className="w-4 h-4 text-primary-foreground" /></div>
          ) : (
            <Logo />
          )}
        </div>
        <SidebarGroup>
          <SidebarGroupLabel>Workspace</SidebarGroupLabel>
          <SidebarGroupContent>
            <SidebarMenu>
              {items.map((item) => (
                <SidebarMenuItem key={item.title}>
                  <SidebarMenuButton asChild>
                    <NavLink to={item.url} end={item.end}
                      className={({ isActive }) =>
                        `flex items-center gap-3 ${isActive ? "bg-sidebar-accent text-sidebar-accent-foreground font-medium" : "hover:bg-sidebar-accent/60"}`
                      }>
                      <item.icon className="w-4 h-4" />
                      {!collapsed && <span>{item.title}</span>}
                    </NavLink>
                  </SidebarMenuButton>
                </SidebarMenuItem>
              ))}
            </SidebarMenu>
          </SidebarGroupContent>
        </SidebarGroup>
        <div className="mt-auto p-3">
          <Button variant="ghost" size="sm" onClick={onLogout} className="w-full justify-start gap-2">
            <LogOut className="w-4 h-4" />{!collapsed && "Log out"}
          </Button>
        </div>
      </SidebarContent>
    </Sidebar>
  );
};

const loadFamily = (): FamilyMember[] => {
  try {
    const raw = localStorage.getItem("nn_family");
    if (raw) return JSON.parse(raw);
  } catch {}
  return initialFamily;
};
const loadPrefs = (): PlanPreferences => {
  try {
    const raw = localStorage.getItem("nn_prefs");
    if (raw) return JSON.parse(raw);
  } catch {}
  return {};
};

const Dashboard = () => {
  const navigate = useNavigate();
  const [family, setFamily] = useState<FamilyMember[]>(loadFamily);
  const [prefs, setPrefs] = useState<PlanPreferences>(loadPrefs);
  const [plan, setPlan] = useState<DayPlan[]>(() => generateMealPlan(loadPrefs()));

  useEffect(() => {
    localStorage.setItem("nn_family", JSON.stringify(family));
  }, [family]);

  const regenerate = (newPrefs?: PlanPreferences) => {
    const next = newPrefs ?? prefs;
    if (newPrefs) {
      setPrefs(newPrefs);
      localStorage.setItem("nn_prefs", JSON.stringify(newPrefs));
    }
    setPlan(generateMealPlan(next));
    toast.success("New meal plan generated!");
  };

  const logout = () => {
    localStorage.removeItem("nn_user");
    toast.success("Logged out");
    navigate("/");
  };

  const grocery = buildGroceryList(plan);

  return (
    <SidebarProvider>
      <div className="min-h-screen flex w-full bg-background">
        <AppSidebar onLogout={logout} />
        <div className="flex-1 flex flex-col">
          <header className="h-16 flex items-center justify-between px-4 md:px-6 border-b border-border/60 bg-background/70 backdrop-blur sticky top-0 z-30">
            <div className="flex items-center gap-3">
              <SidebarTrigger />
              <span className="text-sm text-muted-foreground hidden sm:inline">Your kitchen, organized.</span>
            </div>
            <div className="flex items-center gap-2">
              <ThemeToggle />
              <GenerateDialog initial={prefs} onGenerate={regenerate} />
            </div>
          </header>
          <main className="flex-1 p-4 md:p-8">
            <Routes>
              <Route index element={<OverviewSection plan={plan} family={family} onRegenerate={() => regenerate()} />} />
              <Route path="meals" element={<MealPlanSection plan={plan} onRegenerate={() => regenerate()} />} />
              <Route path="nutrition" element={<NutritionSection plan={plan} />} />
              <Route path="family" element={<FamilySection family={family} setFamily={setFamily} />} />
              <Route path="grocery" element={<GrocerySection items={grocery} />} />
              <Route path="*" element={<Navigate to="/dashboard" replace />} />
            </Routes>
          </main>
        </div>
      </div>
    </SidebarProvider>
  );
};

export default Dashboard;
