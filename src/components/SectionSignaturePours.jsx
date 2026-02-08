import { useRef } from "react";
import { useGSAP } from "@gsap/react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { sliderLists, signaturePoursCopy } from "../../constants";

gsap.registerPlugin(ScrollTrigger);

function SectionSignaturePours() {
  const sectionRef = useRef(null);
  const trackRef = useRef(null);
  const headingRef = useRef(null);
  const subRef = useRef(null);

  useGSAP(
    () => {
      if (!sectionRef.current || !trackRef.current) return;
      const section = sectionRef.current;
      const track = trackRef.current;
      const trackWidth = track.scrollWidth;
      const viewportWidth = window.innerWidth;
      const move = -(trackWidth - viewportWidth);

      gsap.from(headingRef.current, {
        opacity: 0,
        y: 40,
        duration: 1,
        ease: "expo.out",
        scrollTrigger: {
          trigger: section,
          start: "top 82%",
          toggleActions: "play none none none",
        },
      });
      gsap.from(subRef.current, {
        opacity: 0,
        y: 20,
        duration: 0.9,
        ease: "expo.out",
        scrollTrigger: {
          trigger: section,
          start: "top 80%",
          toggleActions: "play none none none",
        },
      });
      gsap.fromTo(
        track,
        { x: 0 },
        {
          x: move,
          ease: "none",
          scrollTrigger: {
            trigger: section,
            start: "top bottom",
            end: "bottom top",
            scrub: true,
          },
        }
      );
    },
    { scope: sectionRef }
  );

  return (
    <section
      id="signature-pours"
      ref={sectionRef}
      className="relative py-24 overflow-hidden bg-black"
    >
      <div className="px-5 mb-12">
        <h2
          ref={headingRef}
          className="font-modern-negra text-4xl md:text-5xl text-white"
        >
          {signaturePoursCopy.title}
        </h2>
        <p ref={subRef} className="text-yellow/80 text-lg mt-2">
          {signaturePoursCopy.subtitle}
        </p>
      </div>
      <div className="overflow-hidden">
        <div
          ref={trackRef}
          className="flex gap-8 pl-5 pr-5 will-change-transform"
          style={{ width: "max-content" }}
        >
          {sliderLists.map(({ id, name, image, title, description }) => (
            <div
              key={id}
              className="signature-card flex-shrink-0 w-[85vw] sm:w-[70vw] md:w-[55vw] lg:w-[42rem] rounded-2xl overflow-hidden border border-white/10 bg-white/[0.03]"
            >
              <div className="aspect-[4/5] md:aspect-[3/4] relative">
                <img
                  src={image}
                  alt={name}
                  className="w-full h-full object-cover object-center"
                />
              </div>
              <div className="p-6 md:p-8">
                <h3 className="font-modern-negra text-2xl md:text-3xl text-yellow mb-2">
                  {name}
                </h3>
                <p className="text-white font-medium mb-2">{title}</p>
                <p className="text-white/70 text-sm md:text-base line-clamp-2">
                  {description}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export default SectionSignaturePours;
