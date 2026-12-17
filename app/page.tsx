import ProjectsSection from "../components/ProjectsSection";
import HeroSection from "../components/HeroSection";
import CVSection from "../components/CVSection";

export default function Home() {
  return (
    <main>
      <HeroSection />
      <ProjectsSection featured />
      <CVSection />
    </main>
  );
}
