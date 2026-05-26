import { CursorGlow } from "@/components/CursorGlow";
import { Footer } from "@/components/Footer";
import { LoadingScreen } from "@/components/LoadingScreen";
import { Navbar } from "@/components/Navbar";
import { AboutSection } from "@/pages/AboutSection";
import AchievementsSection from "@/pages/AchievementsSection";
import { ContactSection } from "@/pages/ContactSection";
import { HeroSection } from "@/pages/HeroSection";
import { ProjectsSection } from "@/pages/ProjectsSection";
import { SkillsSection } from "@/pages/SkillsSection";

export default function App() {
  return (
    <>
      <LoadingScreen />
      <CursorGlow />
      <div
        className="min-h-screen bg-background text-foreground"
        style={{ scrollBehavior: "smooth" }}
      >
        <Navbar />
        <main>
          <section id="hero" style={{ scrollMarginTop: "80px" }}>
            <HeroSection />
          </section>
          <section id="about" style={{ scrollMarginTop: "80px" }}>
            <AboutSection />
          </section>
          <section id="skills" style={{ scrollMarginTop: "80px" }}>
            <SkillsSection />
          </section>
          <section id="projects" style={{ scrollMarginTop: "80px" }}>
            <ProjectsSection />
          </section>
          <section id="achievements" style={{ scrollMarginTop: "80px" }}>
            <AchievementsSection />
          </section>
          <section id="contact" style={{ scrollMarginTop: "80px" }}>
            <ContactSection />
          </section>
        </main>
        <Footer />
      </div>
    </>
  );
}
