import About from "@/components/About";
import AppsBuilt from "@/components/AppsBuilt";
import Contact from "@/components/Contact";
import ExperienceTimeline from "@/components/ExperienceTimeline";
import Footer from "@/components/Footer";
import Header from "@/components/Header";
import Hero from "@/components/Hero";
import Resume from "@/components/Resume";
import Skills from "@/components/Skills";
import ValueProposition from "@/components/ValueProposition";

const Index = () => {
  return (
    <div className="min-h-screen">
      <Header />
      <main>
        <Hero />
        <AppsBuilt />
        <ValueProposition />
        <About />
        <ExperienceTimeline />
        <Skills />
        <Resume />
        <Contact />
      </main>
      <Footer />
    </div>
  );
};

export default Index;
