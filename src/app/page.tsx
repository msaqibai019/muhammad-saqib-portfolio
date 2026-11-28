import { Header } from "@/components/Header";
import { Introduction } from "@/components/Introduction";
import { FeaturedProject } from "@/components/FeaturedProject";
import { OtherProjects } from "@/components/OtherProjects";
import { AboutEducation } from "@/components/AboutEducation";
import { SkillsExperience } from "@/components/SkillsExperience";
import { WritingPreview } from "@/components/WritingPreview";
import { ContactSection } from "@/components/ContactSection";
import { Footer } from "@/components/Footer";

export default function Home() {
  return (
    <div className="min-h-screen flex flex-col bg-[var(--bg-page)] text-[var(--text-primary)] transition-colors duration-200">
      <Header />
      <main className="flex-1">
        <Introduction />
        <FeaturedProject />
        <OtherProjects />
        <AboutEducation />
        <SkillsExperience />
        <WritingPreview />
        <ContactSection />
      </main>
      <Footer />
    </div>
  );
}
