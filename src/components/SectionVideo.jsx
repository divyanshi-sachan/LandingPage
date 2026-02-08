import { useRef } from "react";
import { useGSAP } from "@gsap/react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { sectionVideoCopy } from "../../constants";

gsap.registerPlugin(ScrollTrigger);

function SectionVideo() {
  const sectionRef = useRef(null);
  const videoRef = useRef(null);
  const headingRef = useRef(null);
  const subRef = useRef(null);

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
      gsap.from(".section-video-clip", {
        opacity: 0,
        scale: 0.98,
        duration: 1.1,
        ease: "expo.out",
        scrollTrigger: {
          trigger: sectionRef.current,
          start: "top 75%",
          toggleActions: "play none none none",
        },
      });
      if (videoRef.current) {
        gsap.to(videoRef.current, {
          currentTime: videoRef.current.duration || 8,
          ease: "none",
          scrollTrigger: {
            trigger: sectionRef.current,
            start: "top 60%",
            end: "bottom 20%",
            scrub: true,
          },
        });
      }
    },
    { scope: sectionRef }
  );

  return (
    <section
      id="behind-the-bar"
      ref={sectionRef}
      className="relative min-h-screen flex flex-col items-center justify-center py-24 px-5 overflow-hidden bg-black"
    >
      <div className="container mx-auto text-center relative z-10 mb-12">
        <h2
          ref={headingRef}
          className="font-modern-negra text-4xl md:text-6xl text-white mb-4"
        >
          {sectionVideoCopy.title}
        </h2>
        <p ref={subRef} className="text-yellow/90 text-lg md:text-xl max-w-md mx-auto">
          {sectionVideoCopy.subtitle}
        </p>
      </div>
      <div className="section-video-clip w-full max-w-4xl mx-auto rounded-2xl overflow-hidden border border-white/10 aspect-video">
        <video
          ref={videoRef}
          src="/videos/input.mp4"
          muted
          playsInline
          preload="auto"
          className="w-full h-full object-cover"
        />
      </div>
    </section>
  );
}

export default SectionVideo;
