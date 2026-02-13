import { useEffect, useRef, useState } from "react";
import {
  Shield,
  HeartPulse,
  Brain,
  Dumbbell,
  Music,
  Wallet,
} from "lucide-react";

const initiatives = [
  {
    icon: Shield,
    title: "RFID Entry–Exit System",
    desc: "Implementing an RFID-based entry–exit system similar to the library to resolve campus access issues.",
  },
  {
    icon: HeartPulse,
    title: "Better Healthcare Support",
    desc: "Improved doctor availability, grievance redressal portal, and opening of a pharmacy shop on campus.",
  },
  {
    icon: Brain,
    title: "Mental Health Support",
    desc: "Ensure counsellor availability on weekends through the Anandam initiative for student well-being.",
  },
  {
    icon: Dumbbell,
    title: "24×7 Sports Complex",
    desc: "Round-the-clock access to the sports complex so students can exercise on their own schedule.",
  },
  {
    icon: Music,
    title: "Community Room",
    desc: "A dedicated space for dancers and musicians to practice peacefully without disturbances.",
  },
  {
    icon: Wallet,
    title: "Better Monetary Support",
    desc: "Ensuring quick and effective reimbursements for students representing campus at events.",
  },
];

const InitiativesSection = () => {
  const ref = useRef<HTMLDivElement>(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const obs = new IntersectionObserver(
      ([e]) => { if (e.isIntersecting) setVisible(true); },
      { threshold: 0.1 }
    );
    if (ref.current) obs.observe(ref.current);
    return () => obs.disconnect();
  }, []);

  return (
    <section id="initiatives" className="section-padding">
      <div ref={ref} className="max-w-6xl mx-auto">
        <h2 className="font-display text-3xl sm:text-4xl font-bold text-primary text-center mb-4">
          Reimagining My Campus
        </h2>
        <p className="text-muted-foreground text-center mb-12 max-w-xl mx-auto">
          Key initiatives to transform student life at IIM Jammu
        </p>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {initiatives.map((item, i) => (
            <div
              key={item.title}
              className={`group bg-card rounded-xl border border-border p-6 shadow-sm hover:shadow-lg hover:-translate-y-1 transition-all duration-300 ${
                visible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
              }`}
              style={{ transitionDelay: visible ? `${i * 100}ms` : "0ms" }}
            >
              <div className="w-12 h-12 rounded-lg bg-primary/10 flex items-center justify-center mb-4 group-hover:bg-primary/20 transition-colors">
                <item.icon className="text-primary" size={24} />
              </div>
              <h3 className="font-display text-lg font-semibold text-foreground mb-2">
                {item.title}
              </h3>
              <p className="text-muted-foreground text-sm leading-relaxed">
                {item.desc}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default InitiativesSection;
