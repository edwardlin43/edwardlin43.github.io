import { Navbar } from "../components/Navbar";
import {ThemeToggle} from "../components/ThemeToggle";
import { useEffect } from "react";
import { useLocation } from "react-router-dom";
import { StarBackground } from "@/components/StarBackground";
import { HeroSection } from "../components/HeroSection";
import { AboutSection } from "../components/AboutSection";
import { SkillsSection } from "../components/SkillsSection";
import { ProjectsSection } from "../components/ProjectsSection";
import { ContactSection } from "../components/ContactSection";
import { Footer } from "../components/footer";

export const Home = () => {
    const location = useLocation();

    useEffect(() => {
      if (location.hash === "#projects") {
        const projectsSection = document.getElementById("projects");
        if (projectsSection) {
          projectsSection.scrollIntoView({ behavior: "auto", block: "start" });
        }
      }
    }, [location.hash]);

    return (
        <div className="min-h-screen bg-background text-foreground overflow-x-hidden">
          {/*Theme Toggle */}
          <ThemeToggle />
          {/*Background Effects */}
          <StarBackground /> 

          {/*Navbar */}
          <Navbar />
          {/*Main Content */}
          <main>
            <HeroSection />
            <AboutSection />
            <ProjectsSection />
            <SkillsSection />
            <ContactSection />
          </main>

          {/*Footer */}
          <Footer />
        </div>
    );
};