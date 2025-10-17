import { SiteHeader } from "@/components/shared/site-header";
import { HeroSection } from "@/components/shared/hero-section";
import { AboutSection } from "@/components/shared/about-section";
import { ProjectsSection } from "@/components/shared/projects-section";
import { SkillsSection } from "@/components/shared/skills-section";
import { ContactSection } from "@/components/shared/contact-section";
import { SiteFooter } from "@/components/shared/site-footer";

const Page = () => {
  return (
    <div className="relative flex min-h-screen flex-col gap-12">
      <SiteHeader />
      <main className="flex-1 space-y-10">
        <HeroSection />
        <AboutSection />
        <ProjectsSection />
        <SkillsSection />
        <ContactSection />
      </main>
      <SiteFooter />
    </div>
  );
};

export default Page;
