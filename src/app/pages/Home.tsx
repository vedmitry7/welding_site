import { Header } from "../components/Header";
import { Hero } from "../components/Hero";
import { Services } from "../components/Services";
import { WhyChooseUs } from "../components/WhyChooseUs";
import { Capabilities } from "../components/Capabilities";
import { Portfolio } from "../components/Portfolio";
import { Process } from "../components/Process";
import { Contact } from "../components/Contact";
import { Footer } from "../components/Footer";
import { ScrollToTop } from "../components/ScrollToTop";

export function Home() {
  return (
    <div className="min-h-screen flex flex-col">
      <Header />
      <main className="flex-1">
        <Hero />
        <Services />
        <WhyChooseUs />
        <Capabilities />
        <Portfolio />
        <Process />
        <Contact />
      </main>
      <Footer />
      <ScrollToTop />
    </div>
  );
}