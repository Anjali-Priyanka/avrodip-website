import { useEffect, useRef, useState } from "react";
import profilePhoto from "@/assets/vote QR.jpeg";

const AddressSection = () => {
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
    <section id="address" className="section-padding section-alt">
      <div
        ref={ref}
        className={`max-w-6xl mx-auto px-4 transition-all duration-1000 ${
          visible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-12"
        }`}
      >
        <h2 className="font-display text-3xl sm:text-4xl font-bold text-primary text-center mb-10">
          आपके विचार और मेरे विचार
        </h2>

        <div className="flex flex-col md:flex-row gap-10 items-stretch">
          
          {/* IMAGE CONTAINER 
              - Increased width for the poster
              - overflow-hidden + rounded-3xl ensures the image corners are rounded
          */}
          <div className="w-full max-w-[250px] md:max-w-[310px] shrink-0 shadow-2xl rounded-3xl overflow-hidden border border-border">
            <img 
              src={profilePhoto} 
              alt="Avrodip Modi" 
              className="w-full h-full object-cover block" 
            />
          </div>

          {/* TEXT CONTENT 
              - Added flex-1 to ensure it takes up the remaining space properly
          */}
          <div className="flex-1 bg-card rounded-3xl shadow-md p-8 sm:p-10 border border-border space-y-5 text-foreground/90 leading-relaxed text-lg sm:text-xl flex flex-col justify-center text-4xl">
            <p>
              Good morning to all my family members of IIM Jammu.
            </p>
            <p>
              <strong className="text-primary font-semibold">Avrodip Modi</strong>, I hold the role of Student Coordinator in the <strong className="text-primary font-semibold">Anandam Committee</strong> and am a member of the Arts Club at IIM Jammu. 
            </p>
            <p>
              There are countless aspects of our institution that can be improved -whether it is infrastructure, well-being, or everyday student experience. Together, as one student community, we share our voices and aspirations. This time, let those aspirations turn into meaningful priorities that are thoughtfully recognized and genuinely realized.
            </p>
          </div>
          
        </div>
      </div>
    </section>
  );
};

export default AddressSection;