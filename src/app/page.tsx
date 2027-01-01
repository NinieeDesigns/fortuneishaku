import { HeroSection } from '@/components/HeroSection';
import { FallingManifesto } from '@/components/FallingManifesto';
import { AboutSection } from '@/components/AboutSection';
import { FeaturedShowcase } from '@/components/FeaturedShowcase';
import { ProjectsSection } from '@/components/ProjectsSection';
import { ExperienceSection } from '@/components/ExperienceSection';
import { ContactFooter } from '@/components/ContactFooter';

export default function HomePage() {
  return (
    <>
      <HeroSection />
      <FallingManifesto />
      <AboutSection />
      <FeaturedShowcase />
      <ProjectsSection />
      <ExperienceSection />
      <ContactFooter />
    </>
  );
}
