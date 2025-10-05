import HeroSection from "./HeroSection";
import ProjectsGrid from "./ProjectsGrid";
import SkillsSection from "./SkillsSection";
import ContactSection from "./ContactSection";

export default function Home() {
  return (
    <div className="min-h-screen bg-background">
      <HeroSection />
      <ProjectsGrid />
      <SkillsSection />
      <ContactSection />
    </div>
  );
}