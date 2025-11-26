import Navigation from "@/components/Navigation";
import Hero from "@/components/Hero";
import SkillsSection from "@/components/SkillsSection";
import UIUXSection from "@/components/sections/UIUXSection";
import WebsitesSection from "@/components/sections/WebsitesSection";
import AppsSection from "@/components/sections/AppsSection";
import Contact from "@/components/Contact";

const Index = () => {
  return (
    <div className="min-h-screen">
      <Navigation />
      <main>
        <div id="hero">
          <Hero />
        </div>
        <SkillsSection />
        <section id="portfolio" aria-label="Portfolio Projects">
          <UIUXSection />
          <WebsitesSection />
          <AppsSection />
        </section>
        <Contact />
      </main>
      
      <footer className="py-8 text-center text-muted-foreground border-t border-border">
        <p>© 2024 Malik Safiullah Jamil. All rights reserved.</p>
      </footer>
    </div>
  );
};

export default Index;
