import Header from "./components/Header";
import Footer from "./components/Footer";
import Hero from "./sections/Hero";
import Logos from "./sections/Logos";
import HowItWorks from "./sections/HowItWorks";
import Products from "./sections/Products";
import BeforeAfter from "./sections/BeforeAfter";
import Solutions from "./sections/Solutions";
import Pricing from "./sections/Pricing";
import About from "./sections/About";
import CTA from "./sections/CTA";
import FAQs from "./sections/FAQs";
import Contact from "./sections/Contact";

export default function Home() {
  return (
    <>
      <Header />
      <main>
        <Hero />
        <Logos />
        <HowItWorks />
        <BeforeAfter />
        <Products />
        <Solutions />
        <Pricing />
        <About />
        <CTA />
        <FAQs />
        <Contact />
      </main>
      <Footer />
    </>
  );
}
