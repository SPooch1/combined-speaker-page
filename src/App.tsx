import { Navigation } from "./components/Navigation";
import { Hero } from "./components/Hero";
import { ProblemSection } from "./components/ProblemSection";
import { TalksSection } from "./components/TalksSection";
import { FrameworkSection } from "./components/FrameworkSection";
import { VideoSection } from "./components/VideoSection";
import { AboutSection } from "./components/AboutSection";
import { OutcomesSection } from "./components/OutcomesSection";
import { TestimonialsSection } from "./components/TestimonialsSection";
import { BookingProcess } from "./components/BookingProcess";
import { SHRMSection } from "./components/SHRMSection";
import { FAQSection } from "./components/FAQSection";
import { ContactSection } from "./components/ContactSection";
import { Footer } from "./components/Footer";

function App() {
  return (
    <div className="min-h-screen bg-background">
      <Navigation />
      <main>
        <Hero />
        <ProblemSection />
        <TalksSection />
        <FrameworkSection />
        <VideoSection />
        <AboutSection />
        <OutcomesSection />
        <TestimonialsSection />
        <BookingProcess />
        <SHRMSection />
        <FAQSection />
        <ContactSection />
      </main>
      <Footer />
    </div>
  );
}

export default App;

