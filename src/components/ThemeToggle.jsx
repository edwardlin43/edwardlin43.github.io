import {Moon, Sun} from "lucide-react"; 
import { useState } from "react";
import { cn } from "@/lib/utils";

export const ThemeToggle = ({ inNavbar = false }) => {
    const [isDarkMode, setIsDarkMode] = useState(() =>
        localStorage.getItem("theme") === "dark"
    );

    const toggleTheme = () => {
        if (isDarkMode) {
            document.documentElement.classList.remove("dark");
            localStorage.setItem("theme", "light");
           setIsDarkMode(false); 
        } else {
            document.documentElement.classList.add("dark");
            localStorage.setItem("theme", "dark");
            setIsDarkMode(true);
        }
    };

    return (
      <button onClick={toggleTheme} className={cn(
        inNavbar
          ? "p-2 rounded-full transition-colors duration-300"
          : "fixed top-5 right-5 z-[90] max-sm:hidden p-2 rounded-full transition-colors duration-300",
        "focus:outline-hidden"
      )} aria-label={isDarkMode ? "Switch to light mode" : "Switch to dark mode"}>
        {" "}
        {isDarkMode ? (
            <Sun className="h-6 w-6 text-yellow-300" /> 
        ) : (
            <Moon className="h-6 w-6 text-blue-900" />
        )}
      </button>
    );
};