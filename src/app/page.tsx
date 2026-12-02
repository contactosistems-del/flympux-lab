import { Navbar } from "@/components/Navbar";
import { Hero } from "@/components/Hero";
import { Services } from "@/components/Services";
import { Solutions } from "@/components/Solutions";
import { AutomationFlow } from "@/components/AutomationFlow";
import { LiveStudio } from "@/components/LiveStudio";
import { ProjectsTicker } from "@/components/ProjectsTicker";
import { Projects } from "@/components/Projects";
import { Packages } from "@/components/Packages";
import { Production } from "@/components/Production";
import { Process } from "@/components/Process";
import { About } from "@/components/About";
import { Complementary } from "@/components/Complementary";
import { Contact } from "@/components/Contact";
import { Footer } from "@/components/Footer";

/**
 * Página de inicio. Las secciones numeradas (01–08) son las principales; AutomationFlow, LiveStudio
 * y ProjectsTicker son bandas visuales intermedias sin numeración;
 * Production es la línea comercial de producción audiovisual (Reels).
 */
export default function Home() {
  return (
    <>
      <Navbar />
      <main id="contenido">
        <Hero />
        <Services />
        <AutomationFlow />
        <Solutions />
        <LiveStudio />
        <ProjectsTicker />
        <Projects />
        <Packages />
        <Production />
        <Process />
        <About />
        <Complementary />
        <Contact />
      </main>
      <Footer />
    </>
  );
}
