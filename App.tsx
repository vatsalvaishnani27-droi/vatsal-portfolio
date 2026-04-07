/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import Projects from "./components/Projects";
import About from "./components/About";
import Skills from "./components/Skills";
import Process from "./components/Process";
import Contact from "./components/Contact";
import Footer from "./components/Footer";
import Services from "./components/Services";
import Gallery from "./components/Gallery";
import Career from "./components/Career";

export default function App() {
  return (
    <div className="font-sans selection:bg-white selection:text-black bg-black text-white">
      <div className="grainy" />
      <Navbar />
      <main>
        <Hero />
        <Projects />
        <About />
        <Career />
        <Services />
        <Gallery />
        <Skills />
        <Process />
        <Contact />
      </main>
      <Footer />
    </div>
  );
}

