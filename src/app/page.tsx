import { Navbar } from "@/components/Navbar";
import { Hero } from "@/components/Hero";
import { Services } from "@/components/Services";
import { Solutions } from "@/components/Solutions";
import { Projects } from "@/components/Projects";
import { Packages } from "@/components/Packages";
import { Process } from "@/components/Process";
import { About } from "@/components/About";
import { Complementary } from "@/components/Complementary";
import { Contact } from "@/components/Contact";
import { Footer } from "@/components/Footer";

/** Página de inicio. El orden de las secciones coincide con la numeración de sus encabezados. */
export default function Home() {
  return (
    <>
      <Navbar />
      <main id="contenido">
        <Hero />
        <Services />
        <Solutions />
        <Projects />
        <Packages />
        <Process />
        <About />
        <Complementary />
        <Contact />
      </main>
      <Footer />
    </>
  );
}
