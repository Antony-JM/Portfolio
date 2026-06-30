import "@/App.css";
import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import About from "@/components/About";
import Work from "@/components/Work";
import Skills from "@/components/Skills";
import Contact from "@/components/Contact";
import Footer from "@/components/Footer";

function App() {
  return (
    <div
      data-testid="app-root"
      className="min-h-screen bg-[#030303] text-white antialiased font-sans selection:bg-[#00E5FF]/30 selection:text-white"
    >
      <Navbar />
      <main data-testid="main-content">
        <Hero />
        <About />
        <Work />
        <Skills />
        <Contact />
      </main>
      <Footer />
    </div>
  );
}

export default App;
