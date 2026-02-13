import { useEffect, useRef, useState } from "react";
import galleryPhoto from "@/assets/gallery-photo.jpeg";

const GallerySection = () => {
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
    <section id="gallery" className="w-full">
      <div
        ref={ref}
        className={`transition-all duration-700 ${visible ? "opacity-100" : "opacity-0"}`}
      >
        <img
          src={galleryPhoto}
          alt="A glimpse of Avrodip Modi's journey at IIM Jammu"
          className="w-full object-cover"
        />
      </div>
    </section>
  );
};

export default GallerySection;
