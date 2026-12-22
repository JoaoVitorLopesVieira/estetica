import { Header } from './components/Header';
import { HeroSection } from './components/HeroSection';
import {
  AboutSection,
  DifferentialsSection,
  FinalCtaSection,
  Footer,
  ImportanceSection,
  InstagramSection,
  MobileServiceSection,
  QualitySection,
  ServicesSection,
} from './components/Sections';
import { FloatingWhatsAppButton } from './components/WhatsAppButton';

export default function App() {
  return (
    <div className="min-h-screen bg-[#0B0B0C]">
      <Header />
      <main id="conteudo-principal" tabIndex={-1} className="focus:outline-none">
        <HeroSection />
        <AboutSection />
        <ImportanceSection />
        <ServicesSection />
        <DifferentialsSection />
        <QualitySection />
        <MobileServiceSection />
        <InstagramSection />
        <FinalCtaSection />
      </main>
      <Footer />
      <FloatingWhatsAppButton />
    </div>
  );
}
