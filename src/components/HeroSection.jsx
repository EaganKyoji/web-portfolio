import { LanternCluster } from './LanternCluster';
import { Waves } from './Waves';
import { PORTFOLIO_CONFIG } from '../config/portfolioData';
import { InkText } from './InkText';

export function HeroSection() {
  const { greeting, subtitle, tagline } = PORTFOLIO_CONFIG.hero;

  return (
    <section id="home" className="hero-section">
      <LanternCluster />
      <div className="hero-text" data-koi-avoid>
        <h1><InkText as="span" delay={180}>{greeting}</InkText></h1>
        <InkText as="p" variant="fade" delay={700} className="hero-subtitle">{subtitle}</InkText>
        <InkText as="p" variant="fade" delay={950} className="hero-tagline">{tagline}</InkText>
      </div>
      <Waves />
    </section>
  );
}
