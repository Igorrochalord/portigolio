import { lazy, Suspense } from "react";
import Navbar from "./components/Navbar.jsx";
import Hero from "./components/Hero.jsx";
import ImpactCases from "./components/ImpactCases.jsx";
import Skills from "./components/Skills.jsx";
import Projects from "./components/Projects.jsx";
import Timeline from "./components/Timeline.jsx";
import Testimonials from "./components/Testimonials.jsx";
import Contact from "./components/Contact.jsx";
import Dedication from "./components/Dedication.jsx";
import Services from "./components/Services.jsx";

// Carregado sob demanda: usa o recharts (pesado), que fica fora do bundle inicial.
const TrendsLab = lazy(() => import("./components/TrendsLab.jsx"));

// Seções removidas do layout para deixar a página mais enxuta (arquivos mantidos em components/):
// Dashboard, AutomationScale, GithubActivity e EngineeringMetrics.
export default function App() {
  return (
    <div className="min-h-screen">
      <Navbar />
      <Hero />
      <Services />
      <Projects />
      <ImpactCases />
      <Skills />
      <Timeline />
      <Testimonials />
      <Contact />
      <Suspense fallback={<div style={{ minHeight: 600 }} />}>
        <TrendsLab />
      </Suspense>
      <Dedication />
    </div>
  );
}
