import { useRef } from "react";
import { useGSAP } from "@gsap/react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { sectionGalleryCopy, galleryImages } from "../../constants";

gsap.registerPlugin(ScrollTrigger);

function SectionGallery() {
  const sectionRef = useRef(null);
  const headingRef = useRef(null);
  const subRef = useRef(null);
  const gridRef = useRef(null);

  useGSAP(
    () => {
      if (!sectionRef.current) return;
      gsap.from(headingRef.current, {
        opacity: 0,
        y: 40,
        duration: 1,
        ease: "expo.out",
        scrollTrigger: {
          trigger: sectionRef.current,
          start: "top 82%",
          toggleActions: "play none none none",
        },
      });
      gsap.from(subRef.current, {
        opacity: 0,
        y: 25,
        duration: 0.9,
        ease: "expo.out",
        scrollTrigger: {
          trigger: sectionRef.current,
          start: "top 80%",
          toggleActions: "play none none none",
        },
      });
      const cards = gridRef.current?.querySelectorAll(".gallery-card");
      if (cards?.length) {
        gsap.from(cards, {
          opacity: 0,
          y: 50,
          duration: 0.9,
          ease: "expo.out",
          stagger: 0.08,
          scrollTrigger: {
            trigger: gridRef.current,
            start: "top 85%",
            toggleActions: "play none none none",
          },
        });
      }
    },
    { scope: sectionRef }
  );

  return (
    <section
      id="moments"
      ref={sectionRef}
      className="relative min-h-screen py-24 px-5 overflow-hidden bg-black"
    >
      <div className="container mx-auto text-center mb-16">
        <h2
          ref={headingRef}
          className="font-modern-negra text-4xl md:text-6xl text-white mb-4"
        >
          {sectionGalleryCopy.title}
        </h2>
        <p ref={subRef} className="text-yellow/90 text-lg md:text-xl max-w-md mx-auto">
          {sectionGalleryCopy.subtitle}
        </p>
      </div>
      <div
        ref={gridRef}
        className="container mx-auto grid grid-cols-2 md:grid-cols-4 gap-4 md:gap-6"
      >
        {galleryImages.map((src, i) => (
          <div
            key={i}
            className="gallery-card aspect-square rounded-xl overflow-hidden border border-white/10 bg-white/5"
          >
            <img
              src={src}
              alt=""
              className="w-full h-full object-cover hover:scale-105 transition-transform duration-500"
            />
          </div>
        ))} 
      </div>
    </section>
  );
}

export default SectionGallery;
