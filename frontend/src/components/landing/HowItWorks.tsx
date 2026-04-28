const steps = [
  { n: "01", title: "Build your family", desc: "Add each member with their dietary preferences, allergies, and health goals." },
  { n: "02", title: "Generate your plan", desc: "Our AI crafts a balanced week of meals everyone will actually eat." },
  { n: "03", title: "Shop & cook", desc: "Take the auto-generated grocery list to the store. Cook. Enjoy. Repeat." },
];

export const HowItWorks = () => (
  <section id="how" className="bg-gradient-soft py-24 border-y border-border/60">
    <div className="container">
      <div className="max-w-2xl mb-16">
        <span className="text-sm font-medium text-primary uppercase tracking-wider">How it works</span>
        <h2 className="font-display text-4xl md:text-5xl font-semibold mt-3 text-balance">From chaos to calm in three steps.</h2>
      </div>
      <div className="grid md:grid-cols-3 gap-8 md:gap-6">
        {steps.map((s, i) => (
          <div key={s.n} className="relative">
            <div className="font-display text-7xl font-semibold text-primary/20 leading-none mb-4">{s.n}</div>
            <h3 className="text-xl font-semibold mb-2">{s.title}</h3>
            <p className="text-muted-foreground leading-relaxed">{s.desc}</p>
            {i < steps.length - 1 && (
              <div className="hidden md:block absolute top-8 -right-3 w-6 h-px bg-border" />
            )}
          </div>
        ))}
      </div>
    </div>
  </section>
);
