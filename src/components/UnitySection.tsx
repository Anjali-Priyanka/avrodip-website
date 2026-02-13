import { useEffect, useRef, useState } from "react";
import { Megaphone, ArrowRight, Users } from "lucide-react";

const promises = [
  { icon: Megaphone, text: "The voice of your demands" },
  { icon: ArrowRight, text: "The pipeline between you and the administration" },
  { icon: Users, text: "The first and the last person to stand with you in times of adversity" },
];

const UnitySection = () => {
  const ref = useRef<HTMLDivElement>(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const obs = new IntersectionObserver(
      ([e]) => { if (e.isIntersecting) setVisible(true); },
      { threshold: 0.2 }
    );
    if (ref.current) obs.observe(ref.current);
    return () => obs.disconnect();
  }, []);

  return (
    <section id="unity" className="relative overflow-hidden">
      {/* Maroon background */}
      <div className="absolute inset-0 bg-primary" />
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top_right,hsl(38_55%_52%/0.15),transparent_60%)]" />

      <div
        ref={ref}
        className={`relative z-10 section-padding max-w-4xl mx-auto text-center transition-all duration-700 ${
          visible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
        }`}
      >
        <h2 className="font-display text-3xl sm:text-4xl font-bold text-primary-foreground mb-8">
          Ideas & Impact
        </h2>

        <p className="text-primary-foreground/90 text-lg sm:text-xl leading-relaxed mb-10 max-w-2xl mx-auto">
         Work with me to build a better campus together-one that reflects our shared values, nurtures every voice, and creates opportunities for all of us to grow and succeed.
        </p>


        <div className="grid sm:grid-cols-3 gap-6 mb-12">
          {promises.map((p, i) => (
            <div
              key={i}
              className={`bg-primary-foreground/10 backdrop-blur-sm rounded-xl p-6 border border-primary-foreground/10 transition-all duration-500 ${
                visible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-6"
              }`}
              style={{ transitionDelay: visible ? `${300 + i * 150}ms` : "0ms" }}
            >
              <p.icon className="text-secondary mx-auto mb-3" size={28} />
              <p className="text-primary-foreground/90 text-sm font-medium leading-relaxed">
                {p.text}
              </p>
            </div>
          ))}
        </div>

        <a
          href="#hero"
          className="inline-block bg-secondary hover:bg-secondary/90 text-secondary-foreground font-bold px-8 py-3.5 rounded-lg text-lg shadow-lg hover:shadow-xl transition-all duration-300 hover:-translate-y-0.5"
        >
          Sneak Peek : My Ideas
        </a>
      </div>
    </section>
  );
};

export default UnitySection;
