import type { CSSProperties } from "react";
import { ApproachSection } from "./components/ApproachSection";
import { CasesSection } from "./components/CasesSection";
import { FieldNotesSection } from "./components/FieldNotesSection";
import { Footer } from "./components/Footer";
import { FinalCTASection } from "./components/FinalCTASection";
import { Header } from "./components/Header";
import { Hero } from "./components/Hero";
import { Preloader } from "./components/Preloader";
import { ProofSection } from "./components/ProofSection";
import { ScrollProgress } from "./components/ScrollProgress";
import { ServicesSection } from "./components/ServicesSection";
import { SmoothScroll } from "./components/SmoothScroll";
import { useSiteAnimations } from "./hooks/useSiteAnimations";

export default function App() {
  useSiteAnimations();
  const paperGrainImage = `url("${import.meta.env.BASE_URL}assets/paper-grain.png")`;

  return (
    <div
      className="app-shell"
      style={{ "--paper-grain-image": paperGrainImage } as CSSProperties}
    >
      <Preloader />
      <SmoothScroll />
      <ScrollProgress />
      <Header />
      <main id="main-content">
        <Hero />
        <ProofSection />
        <CasesSection />
        <ApproachSection />
        <ServicesSection />
        <FieldNotesSection />
        <FinalCTASection />
      </main>
      <Footer />
    </div>
  );
}
