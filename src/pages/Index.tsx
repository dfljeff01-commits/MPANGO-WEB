import { Navbar } from '@/components/Navbar';
import { HeroSection } from '@/components/HeroSection';
import { CapabilityStrip } from '@/components/CapabilityStrip';
import { PlatformSection } from '@/components/PlatformSection';
import { WorkflowSection } from '@/components/WorkflowSection';
import { PrinciplesSection } from '@/components/PrinciplesSection';
import { LaunchSection } from '@/components/LaunchSection';
import { Footer } from '@/components/Footer';

const Index = () => (
  <>
    <a href="#main-content" className="skip-link">Skip to content</a>
    <Navbar />
    <main id="main-content">
      <HeroSection />
      <CapabilityStrip />
      <PlatformSection />
      <WorkflowSection />
      <PrinciplesSection />
      <LaunchSection />
    </main>
    <Footer />
  </>
);

export default Index;
