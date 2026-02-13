const FooterSection = () => {
  return (
    <footer className="bg-primary text-primary-foreground py-12">
      <div className="max-w-4xl mx-auto px-4 text-center">
        <h3 className="font-display text-2xl sm:text-3xl font-bold mb-3">
          Together for a Better IIM Jammu
        </h3>
        <p className="text-primary-foreground/70 mb-8 max-w-md mx-auto">
          Driven by Smart Minds
        </p>
        <a
          href="#hero"
          className="inline-block bg-secondary hover:bg-secondary/90 text-secondary-foreground font-bold px-8 py-3 rounded-lg transition-all duration-300 hover:-translate-y-0.5"
        >
          Sneak Peek : My Ideas
        </a>
        <div className="mt-10 pt-6 border-t border-primary-foreground/10 text-primary-foreground/50 text-sm">
          © 2026 Avrodip Modi —  IIM Jammu
        </div>
      </div>
    </footer>
  );
};

export default FooterSection;
