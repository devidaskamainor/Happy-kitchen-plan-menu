import { Link } from "react-router-dom";
import logoImg from "@/assets/nutrinest-logo.jpg";

export const Logo = ({ className = "" }: { className?: string }) => (
  <Link to="/" className={`inline-flex items-center gap-2.5 group ${className}`}>
    <span className="grid place-items-center w-10 h-10 rounded-xl overflow-hidden bg-background shadow-soft group-hover:shadow-glow transition-smooth ring-1 ring-border/60">
      <img src={logoImg} alt="NutriNest AI logo" className="w-full h-full object-cover scale-[1.6]" />
    </span>
    <span className="font-display text-xl font-semibold tracking-tight">
      NutriNest <span className="text-primary">AI</span>
    </span>
  </Link>
);
