import profilePhoto from "@/assets/pp.jpeg";

const HeroSection = () => {
  return (
    <section
      id="hero"
      className="relative min-h-screen flex items-center justify-center bg-primary overflow-hidden"
    >
      {/* Subtle gradient overlay */}
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_bottom_right,hsl(38_55%_52%/0.12),transparent_60%)]" />

      <div className="relative z-10 max-w-4xl mx-auto px-4 text-center">
        {/* Profile photo placeholder */}
        <div className="mx-auto mb-8 w-80 h-80 sm:w-52 sm:h-52 rounded-full border-4 border-secondary bg-muted overflow-hidden shadow-2xl animate-scale-in">
          <img src={profilePhoto} alt="Avrodip Modi" className="w-full h-full object-cover" />
        </div>

        <h1 className="font-display text-4xl sm:text-5xl lg:text-6xl font-extrabold text-primary-foreground mb-3 animate-fade-up">
          Avrodip Modi
        </h1>

        <p
          className="text-secondary text-lg sm:text-xl font-semibold mb-6 animate-fade-up"
          style={{ animationDelay: "0.15s" }}
        >
         Co-ordinator of Anandam Committee, Member of Arts Club IIM JAMMU
        </p>

        <blockquote
          className="text-primary-foreground/90 text-base sm:text-lg italic max-w-2xl mx-auto mb-10 leading-relaxed opacity-0 animate-fade-up"
          style={{ animationDelay: "0.3s" }}
        >
          "Let your voice be heard, your interests appreciated, and your happiness intact."
        </blockquote>

        <a
          href="#unity"
          className="inline-block bg-secondary hover:bg-secondary/90 text-secondary-foreground font-bold px-8 py-3.5 rounded-lg text-lg shadow-lg hover:shadow-xl transition-all duration-300 hover:-translate-y-0.5 opacity-0 animate-fade-up"
          style={{ animationDelay: "0.45s" }}
        >
          Sneak Peek: My Ideas
        </a>
      </div>

      {/* Scroll indicator */}
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 animate-bounce">
        <div className="w-6 h-10 rounded-full border-2 border-primary-foreground/40 flex justify-center pt-2">
          <div className="w-1 h-2 bg-primary-foreground/60 rounded-full" />
        </div>
      </div>
    </section>
  );
};

export default HeroSection;
