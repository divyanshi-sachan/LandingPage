import { useRef } from "react";
import { useGSAP } from "@gsap/react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { featureLists, profileLists, aboutSectionCopy } from "../../constants";

gsap.registerPlugin(ScrollTrigger);

function SectionAbout() {
  const sectionRef = useRef(null);
  const headingRef = useRef(null);
  const storyRef = useRef(null);
  const listRef = useRef(null);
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
          start: "top 78%",
          toggleActions: "play none none none",
        },
      });
      gsap.from(storyRef.current, {
        opacity: 0,
        y: 28,
        duration: 0.9,
        ease: "expo.out",
        scrollTrigger: {
          trigger: sectionRef.current,
          start: "top 76%",
          toggleActions: "play none none none",
        },
      });
      const listItems = listRef.current?.querySelectorAll("li");
      if (listItems?.length) {
        gsap.from(listItems, {
          opacity: 0,
          x: -24,
          duration: 0.8,
          ease: "expo.out",
          stagger: 0.06,
          scrollTrigger: {
            trigger: listRef.current,
            start: "top 85%",
            toggleActions: "play none none none",
          },
        });
      }
      const imgs = gridRef.current?.querySelectorAll(".about-profile-img");
      if (imgs?.length) {
        gsap.from(imgs, {
          opacity: 0,
          scale: 0.92,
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
      id="about"
      ref={sectionRef}
      className="relative min-h-screen py-24 px-5 overflow-hidden bg-black"
    >
      <img
        src="/images/slider-left-leaf.png"
        alt=""
        className="absolute left-0 bottom-0 w-32 md:w-40 opacity-50 pointer-events-none"
      />
      <img
        src="/images/slider-right-leaf.png"
        alt=""
        className="absolute right-0 top-0 w-32 md:w-40 opacity-50 pointer-events-none"
      />
      <div className="container mx-auto relative z-10 flex flex-col lg:flex-row items-start gap-16 lg:gap-12">
        <div className="flex-1 max-w-xl">
          <h2
            ref={headingRef}
            className="font-modern-negra text-4xl md:text-5xl lg:text-6xl text-white mb-6"
          >
            {aboutSectionCopy.headline}
          </h2>
          <p
            ref={storyRef}
            className="text-white/80 text-lg mb-10 leading-relaxed"
          >
            {aboutSectionCopy.story}
          </p>
          <ul ref={listRef} className="space-y-3">
            {featureLists.map((item, i) => (
              <li key={i} className="flex items-center gap-3 text-white/90">
                <span className="text-yellow">—</span>
                {item}
              </li>
            ))}
          </ul>
        </div>
        <div
          ref={gridRef}
          className="grid grid-cols-2 gap-4 w-full lg:max-w-sm flex-shrink-0"
        >
          {profileLists.map(({ imgPath }, i) => (
            <div
              key={i}
              className="about-profile-img aspect-square rounded-xl overflow-hidden border border-white/10"
            >
              <img
                src={imgPath}
                alt=""
                className="w-full h-full object-cover"
              />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export default SectionAbout;
