import { useRef } from "react";
import { useGSAP } from "@gsap/react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { storeInfo, openingHours, socials } from "../../constants";

gsap.registerPlugin(ScrollTrigger);

function SectionContact() {
  const sectionRef = useRef(null);
  const headingRef = useRef(null);
  const addressRef = useRef(null);
  const hoursRef = useRef(null);
  const socialsRef = useRef(null);

  useGSAP(
    () => {
      if (!sectionRef.current) return;
      gsap.from(headingRef.current, {
        opacity: 0,
        y: 32,
        duration: 1,
        ease: "expo.out",
        scrollTrigger: {
          trigger: sectionRef.current,
          start: "top 82%",
          toggleActions: "play none none none",
        },
      });
      gsap.from(addressRef.current, {
        opacity: 0,
        y: 24,
        duration: 0.9,
        ease: "expo.out",
        scrollTrigger: {
          trigger: sectionRef.current,
          start: "top 80%",
          toggleActions: "play none none none",
        },
      });
      gsap.from(hoursRef.current?.querySelectorAll("li") || [], {
        opacity: 0,
        x: -16,
        duration: 0.8,
        ease: "expo.out",
        stagger: 0.05,
        scrollTrigger: {
          trigger: hoursRef.current,
          start: "top 88%",
          toggleActions: "play none none none",
        },
      });
      gsap.from(socialsRef.current?.querySelectorAll("a") || [], {
        opacity: 0,
        y: 16,
        duration: 0.8,
        ease: "expo.out",
        stagger: 0.06,
        scrollTrigger: {
          trigger: socialsRef.current,
          start: "top 88%",
          toggleActions: "play none none none",
        },
      });
    },
    { scope: sectionRef }
  );

  return (
    <section
      id="contact"
      ref={sectionRef}
      className="relative min-h-screen py-24 px-5 overflow-hidden bg-black"
    >
      <img
        src="/images/footer-left-leaf.png"
        alt=""
        className="absolute left-0 bottom-0 w-40 md:w-52 opacity-60 pointer-events-none"
      />
      <img
        src="/images/footer-right-leaf.png"
        alt=""
        className="absolute right-0 top-0 w-40 md:w-52 opacity-60 pointer-events-none"
      />
      <div className="container mx-auto relative z-10">
        <h2
          ref={headingRef}
          className="font-modern-negra text-4xl md:text-5xl text-yellow mb-12"
        >
          {storeInfo.heading}
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-12 lg:gap-16">
          <div ref={addressRef} className="space-y-4">
            <p className="text-white/90 text-lg">{storeInfo.address}</p>
            <div className="space-y-1">
              <a
                href={`tel:${storeInfo.contact.phone.replace(/\D/g, "")}`}
                className="block text-yellow hover:underline"
              >
                {storeInfo.contact.phone}
              </a>
              <a
                href={`mailto:${storeInfo.contact.email}`}
                className="block text-yellow hover:underline"
              >
                {storeInfo.contact.email}
              </a>
            </div>
          </div>
          <ul ref={hoursRef} className="space-y-2">
            <li className="text-white/70 font-medium text-sm uppercase tracking-wider mb-2">
              Hours
            </li>
            {openingHours.map(({ day, time }, i) => (
              <li key={i} className="flex justify-between gap-6 text-white/80">
                <span>{day}</span>
                <span>{time}</span>
              </li>
            ))}
          </ul>
          <div ref={socialsRef} className="flex flex-col gap-2">
            <span className="text-white/70 font-medium text-sm uppercase tracking-wider mb-2">
              Follow us
            </span>
            <div className="flex gap-4">
              {socials.map(({ name, icon, url }) => (
                <a
                  key={name}
                  href={url}
                  target="_blank"
                  rel="noreferrer noopener"
                  className="w-10 h-10 flex items-center justify-center rounded-full border border-white/30 hover:border-yellow hover:bg-yellow/10 transition-colors"
                  aria-label={name}
                >
                  <img src={icon} alt="" className="w-5 h-5" />
                </a>
              ))}
            </div>
          </div>
        </div>
        <div className="mt-16 flex justify-center">
          <img
            src="/images/footer-drinks.png"
            alt=""
            className="max-w-md w-full h-auto object-contain opacity-80"
          />
        </div>
        <p className="mt-12 pt-8 border-t border-white/10 text-center text-white/50 text-sm">
          © {new Date().getFullYear()} Velvet Pour. Crafted with care.
        </p>
      </div>
    </section>
  );
}

export default SectionContact;
