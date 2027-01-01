import HeroSection from '@/components/sections/Hero';
import AboutSection from '@/components/sections/About';
import FocusSection from '@/components/sections/Focus';
import ProjectsSection from '@/components/sections/projects/Projects';
import NowFocusSection from '@/components/sections/NowFocus';
import JourneySection from '@/components/sections/Journey';
import FooterSection from '@/components/sections/Footer';

export default function HomePage() {
  return (
    <div className="bg-dark-bg min-h-screen">
      <HeroSection />
      <AboutSection />
      <FocusSection />
      <ProjectsSection />
      <NowFocusSection />
      <JourneySection />
      <FooterSection />
    </div>
  );
}
