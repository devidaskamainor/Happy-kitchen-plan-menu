import { Logo } from "./Logo";

export const Footer = () => (
  <footer className="border-t border-border/60 bg-gradient-soft">
    <div className="container py-12 flex flex-col md:flex-row items-center justify-between gap-6">
      <Logo />
      <p className="text-sm text-muted-foreground">© {new Date().getFullYear()} NutriNest AI. Smart meals for your family.</p>
      <div className="flex gap-6 text-sm text-muted-foreground">
        <a href="#" className="hover:text-foreground transition-smooth">Privacy</a>
        <a href="#" className="hover:text-foreground transition-smooth">Terms</a>
        <a href="#" className="hover:text-foreground transition-smooth">Contact</a>
      </div>
    </div>
  </footer>
);
