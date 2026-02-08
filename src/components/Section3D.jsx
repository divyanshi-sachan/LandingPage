import { useRef, Suspense } from "react";
import { useGSAP } from "@gsap/react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { Canvas } from "@react-three/fiber";
import { Float, MeshTransmissionMaterial, Environment } from "@react-three/drei";
import { section3DCopy } from "../../constants";

gsap.registerPlugin(ScrollTrigger);

function SceneContent() {
  return (
    <>
      <ambientLight intensity={0.4} />
      <directionalLight position={[10, 10, 5]} intensity={1.2} />
      <pointLight position={[-10, -10, -5]} intensity={0.5} color="#e7d393" />
      <Float speed={2} rotationIntensity={0.4} floatIntensity={0.8}>
        <mesh>
          <torusKnotGeometry args={[1.2, 0.4, 128, 32]} />
          <MeshTransmissionMaterial
            backside
            samples={4}
            thickness={0.8}
            chromaticAberration={0.25}
            anisotropy={0.3}
            distortion={0.2}
            distortionScale={0.5}
            temporalDistortion={0.1}
            iridescence={0.4}
            iridescenceIOR={1}
            iridescenceThicknessRange={[0, 1400]}
            clearcoat={0.5}
            color="#e7d393"
            envMapIntensity={1}
          />
        </mesh>
      </Float>
      <Float speed={1.5} rotationIntensity={0.2} floatIntensity={0.5}>
        <mesh position={[2.5, 0.5, -1]}>
          <icosahedronGeometry args={[0.8, 1]} />
          <meshStandardMaterial color="#1a1a1a" metalness={0.8} roughness={0.2} />
        </mesh>
      </Float>
      <Float speed={2.2} rotationIntensity={0.3} floatIntensity={0.6}>
        <mesh position={[-2, -0.3, -0.5]}>
          <octahedronGeometry args={[0.7, 0]} />
          <meshStandardMaterial color="#2a2a2a" metalness={0.6} roughness={0.3} />
        </mesh>
      </Float>
      <Environment preset="night" />
    </>
  );
}

function Section3D() {
  const sectionRef = useRef(null);
  const canvasRef = useRef(null);
  const headingRef = useRef(null);
  const subRef = useRef(null);

  useGSAP(
    () => {
      if (!sectionRef.current) return;
      gsap.from(headingRef.current, {
        opacity: 0,
        y: 50,
        duration: 1,
        ease: "expo.out",
        scrollTrigger: {
          trigger: sectionRef.current,
          start: "top 80%",
          toggleActions: "play none none none",
        },
      });
      gsap.from(subRef.current, {
        opacity: 0,
        y: 30,
        duration: 0.9,
        ease: "expo.out",
        delay: 0.2,
        scrollTrigger: {
          trigger: sectionRef.current,
          start: "top 78%",
          toggleActions: "play none none none",
        },
      });
      gsap.from(canvasRef.current, {
        opacity: 0,
        scale: 0.95,
        duration: 1.2,
        ease: "expo.out",
        scrollTrigger: {
          trigger: sectionRef.current,
          start: "top 75%",
          toggleActions: "play none none none",
        },
      });
    },
    { scope: sectionRef }
  );

  return (
    <section
      id="craft"
      ref={sectionRef}
      className="relative min-h-screen flex flex-col items-center justify-center py-24 px-5 overflow-hidden bg-black"
    >
      <div className="container mx-auto text-center relative z-10 mb-12">
        <h2
          ref={headingRef}
          className="font-modern-negra text-4xl md:text-6xl text-white mb-4"
        >
          {section3DCopy.title}
        </h2>
        <p ref={subRef} className="text-yellow/90 text-lg md:text-xl max-w-md mx-auto">
          {section3DCopy.subtitle}
        </p>
      </div>
      <div
        ref={canvasRef}
        className="w-full max-w-2xl h-[50vh] min-h-[320px] rounded-2xl overflow-hidden border border-white/10"
      >
        <Canvas camera={{ position: [0, 0, 5], fov: 45 }} dpr={[1, 2]}>
          <Suspense fallback={null}>
            <SceneContent />
          </Suspense>
        </Canvas>
      </div>
    </section>
  );
}

export default Section3D;
