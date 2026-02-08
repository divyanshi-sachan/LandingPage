import { useRef } from "react";
import { useGSAP } from "@gsap/react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { artSectionCopy } from "../../constants";

gsap.registerPlugin(ScrollTrigger);

function SectionTheArt() {
  const sectionRef = useRef(null);
  const titleRef = useRef(null);
  const glassRef = useRef(null);
  const taglineRef = useRef(null);
  const leftRef = useRef(null);
  const bulletsRef = useRef(null);

  useGSAP(
    () => {
      if (!sectionRef.current) return;
      gsap.from(titleRef.current, {
        opacity: 0,
        y: 40,
        duration: 1,
        ease: "expo.out",
        scrollTrigger: {
          trigger: sectionRef.current,
          start: "top 78%",
          toggleActions: "play none none none",
        },
      });
      gsap.from(glassRef.current, {
        opacity: 0,
        scale: 0.96,
        duration: 1.1,
        ease: "expo.out",
        scrollTrigger: {
          trigger: sectionRef.current,
          start: "top 75%",
          toggleActions: "play none none none",
        },
      });
      gsap.from(taglineRef.current, {
        opacity: 0,
        y: 20,
        duration: 0.9,
        ease: "expo.out",
        scrollTrigger: {
          trigger: taglineRef.current,
          start: "top 90%",
          toggleActions: "play none none none",
        },
      });
      gsap.from(leftRef.current?.querySelectorAll("p") || [], {
        opacity: 0,
        x: -30,
        duration: 0.8,
        ease: "expo.out",
        stagger: 0.08,
        scrollTrigger: {
          trigger: leftRef.current,
          start: "top 85%",
          toggleActions: "play none none none",
        },
      });
      gsap.from(bulletsRef.current?.querySelectorAll("li") || [], {
        opacity: 0,
        x: 30,
        duration: 0.8,
        ease: "expo.out",
        stagger: 0.08,
        scrollTrigger: {
          trigger: bulletsRef.current,
          start: "top 85%",
          toggleActions: "play none none none",
        },
      });
    },
    { scope: sectionRef }
  );

  return (
    <section
      id="work"
      ref={sectionRef}
      className="relative min-h-screen py-24 px-5 overflow-hidden bg-black"
    >
      <div className="container mx-auto relative z-10">
        <h2
          ref={titleRef}
          className="font-modern-negra text-5xl md:text-7xl lg:text-8xl text-white/90 text-center mb-8 md:mb-12 tracking-tight"
          style={{ textShadow: "0 2px 20px rgba(0,0,0,0.5)" }}
        >
          {artSectionCopy.title}
        </h2>

        <div className="flex flex-col lg:flex-row items-center justify-between gap-12 lg:gap-8">
          <div
            ref={leftRef}
            className="hidden lg:block w-full lg:max-w-[200px] space-y-2 text-white/70 text-sm md:text-base"
          >
            {artSectionCopy.leftLines.map((line, i) => (
              <p key={i}>{line}</p>
            ))}
          </div>

          <div ref={glassRef} className="flex-1 flex flex-col items-center max-w-xl mx-auto">
            <div
              className="art-glass-cutout w-full aspect-[3/4] max-h-[60vh] bg-cover bg-center"
              style={{ backgroundImage: "url(/images/under-img.jpg)" }}
              role="img"
              aria-label="Craft in action"
            />
            <p
              ref={taglineRef}
              className="font-modern-negra text-xl md:text-2xl text-white mt-6 text-center"
            >
              {artSectionCopy.tagline}
            </p>
          </div>

          <ul
            ref={bulletsRef}
            className="flex flex-col gap-4 w-full lg:max-w-[180px]"
          >
            {artSectionCopy.bullets.map((label, i) => (
              <li
                key={i}
                className="flex items-center gap-3 text-white"
              >
                <img
                  src="/images/check.png"
                  alt=""
                  className="w-5 h-5 flex-shrink-0 opacity-90"
                />
                <span className="text-sm md:text-base">{label}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}

export default SectionTheArt;
