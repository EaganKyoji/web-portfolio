import { Navbar } from './components/Navbar';
import { KoiPondCanvas } from './components/KoiPondCanvas';
import { HeroSection } from './components/HeroSection';
import { TechStackSection } from './components/TechStackSection';
import { ProjectsSection } from './components/ProjectsSection';
import { ContactSection } from './components/ContactSection';
import { LeafCursorEffect } from './components/LeafCursorEffect';

export default function App() {
  return (
    <>
      <LeafCursorEffect />
      <Navbar />

      <main style={{ position: 'relative' }}>
        <KoiPondCanvas />
        <HeroSection />
        <TechStackSection />
        <ProjectsSection />
      </main>

      <ContactSection />
    </>
  );
}