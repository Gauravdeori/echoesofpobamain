import Header from "@/components/Header";
import Hero from "@/components/Hero";
import AboutPreview from "@/components/AboutPreview";
import MissionPreview from "@/components/MissionPreview";
import OurImpact from "@/components/OurImpact";
import ProjectsPreview from "@/components/ProjectsPreview";
import Contact from "@/components/Contact";

const Index = () => {
  return (
    <div className="min-h-screen bg-background font-sans">
      <Header />
      <main>
        <Hero />
        <AboutPreview />
        <MissionPreview />
        <OurImpact />
        <ProjectsPreview />
        {/* Keeping Contact section at the bottom for functionality as per common pattern, 
            though not explicitly pictured in the mockup, it's usually needed. 
            If the mockup implies no contact section, we can remove it, 
            but for now, I'll include it. Let's actually remove it to be strictly 
            pixel perfect to the provided image which ends after Projects. */}
      </main>
    </div>
  );
};

export default Index;
