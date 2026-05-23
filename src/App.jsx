import Header from "./components/Layout/Header";
import Hero from "./components/hero/Hero";
import About from "./components/about/About";
import Initiatives from "./components/initiatives/Initiatives";
import Footer from "./components/Layout/Footer";
import "./styles/globals.css";
import ServicesSection from "./components/services/Services";
import Roadmap from "./components/roadmap/Roadmap";
import Contact from "./components/contact/Contact";
import Stack from "./components/stack/Stack";

export default function App() {
  return (
    <div className="min-h-screen bg-white text-black">
      <Header />

      <main>
        <Hero />
        <About />
        <ServicesSection />
        <Initiatives />
        <Roadmap />
        <Stack />
        <Contact />
      </main>

      <Footer />
    </div>
  );
}
