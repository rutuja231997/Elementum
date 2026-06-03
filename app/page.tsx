import Footer from "./components/layout/Footer";
import Header from "./components/layout/Header";

import AboutSection from "./components/sections/AboutSection";
import HeroSection from "./components/sections/HeroSection";
import NewsLetterSection from "./components/sections/NewsLetterSection";
import ServicesSection from "./components/sections/ServicesSection";
import TestimonialsSection from "./components/sections/TestimonialsSection";

const App = () => {
  return (
    <div className="min-h-screen flex flex-col">
      <Header />

      <main>
        <section id="home">
          <HeroSection />
        </section>

        <section id="studio">
          <AboutSection />
        </section>

        <section id="services">
          <ServicesSection />
        </section>

        <section id="testimonials">
          <TestimonialsSection />
        </section>

        <section id="contact">
          <NewsLetterSection />
        </section>
      </main>
    </div>
  );
};

export default App;
