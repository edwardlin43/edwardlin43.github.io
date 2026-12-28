import { useState } from "react";
import { cn } from "@/lib/utils";

const skills = [
    //Technical skills
    { name: "Python", level: 100, category: "technical skills" },
    { name: "HTML", level: 100, category: "technical skills" },
    { name: "ReactJS", level: 100, category: "technical skills" },
    { name: "TailwindCSS", level: 100, category: "technical skills" },
    { name: "3D Printing", level: 100, category: "technical skills" },
    { name: "MS Office", level: 100, category: "technical skills" },
    { name: "Google Workspace", level: 100, category: "technical skills" },
    { name: "Arduino", level: 100, category: "technical skills" },
    { name: "Autodesk Inventor", level: 100, category: "technical skills" },
    { name: "VS Code", level: 100, category: "technical skills" },
    { name: "Git/Github", level: 100, category: "technical skills" },
    { name: "JavaScript", level: 100, category: "technical skills" },
    { name: "C", level: 100, category: "technical skills" },
    { name: "Quartus", level: 100, category: "technical skills" },
    { name: "PSpice", level: 100, category: "technical skills" },
    { name: "AD3 (Digilent Analog Discovery 3) with WaveForms", level: 100, category: "technical skills" },
    { name: "Verilog", level: 100, category: "technical skills" },
    { name: "VHDL", level: 100, category: "technical skills" },




    //Certs+Languages
    { name: "Standard First Aid & CPR C", level: 100, category: "certifications and languages"},
    { name: "National Lifeguard", level: 100, category: "certifications and languages"},
    { name: "Aquatic Instructor Certified", level: 100, category: "certifications and languages"},
    { name: "English", level: 100, category: "certifications and languages"},
    { name: "Mandarin Chinese", level: 100, category: "certifications and languages"},

    //Interests
    { name: "Weightlifting", level: 100, category: "interests"},
    { name: "Badminton", level: 100, category: "interests"},
    { name: "Piano", level: 100, category: "interests"},
    { name: "Chess", level: 100, category: "interests"},
    { name: "Swimming", level: 100, category: "interests"},

];

const category = ["all", "technical skills", "certifications and languages", "interests"];

export const SkillsSection = () => {
  const [activeCategory, setActiveCategory] = useState("all")
  
  const filteredSkills = skills.filter(
    (skill) => activeCategory === "all" || skill.category === activeCategory
  );
  return (
    <section 
      id="skills"
      className="py-24 px-4 relative bg-secondary/30"
    >
        <div className="container mx-auto max-w-5xl">
          <h2 className="text-3xl md:text-4xl font-bold mb-12 text-center">
            My <span className="text-primary"> Skills, Certifications, and Interests</span>
          </h2>

          <div className="flex flex-wrap justify-center gap-4 mb-12">
            {category.map((category, key) => (
              <button 
                key={key}
                onClick={() => setActiveCategory(category)}
                className={cn(
                    "px-5 py-2 rounded-full transition-colors duration-300 capitalize",
                    activeCategory === category ? "bg-primary text-primary-foreground" : "bg-secondary/70 text-foreground hover:bg-secondary"
                
                )}
              >
                {category}
              </button>
            ))}

          </div>

          <div className="flex flex-wrap justify-center gap-3">
            {filteredSkills.map((skill) => (
              <span
                key={skill.name}
                className="rounded-full border bg-card px-4 py-2 font-medium shadow-xs"
              >
                {skill.name}
              </span>
            ))}
          </div>
        </div>


    </section>
  );
};