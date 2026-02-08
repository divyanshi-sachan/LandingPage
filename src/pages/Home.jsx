import { ScrollTrigger, SplitText } from "gsap/all";
import gsap from "gsap";
import Navbar from "../components/navbar";
import Hero from "../components/hero";
import Cocktails from "../components/cocktails";
import SectionAbout from "../components/SectionAbout";
import Section3D from "../components/Section3D";
import SectionVideo from "../components/SectionVideo";
import SectionSignaturePours from "../components/SectionSignaturePours";
import SectionTheArt from "../components/SectionTheArt";
import SectionGallery from "../components/SectionGallery";
import SectionContact from "../components/SectionContact";

gsap.registerPlugin(ScrollTrigger, SplitText);

const Home = () => {
  return (
    <main>
      <Navbar />
      <Hero />
      <Cocktails />
      <SectionAbout />
      <Section3D />
      <SectionVideo />
      <SectionSignaturePours />
      <SectionTheArt />
      <SectionGallery />
      <SectionContact />
    </main>
  );
};

export default Home;
