import { cn } from "@/lib/utils";
import { useEffect, useRef, useState } from "react";
import { Menu, X } from "lucide-react";
import { Link, useLocation } from "react-router-dom";
import { ThemeToggle } from "./ThemeToggle";

const navItems = [
    {name: "Home", href: "#hero"},
    {name: "About", href: "#about"},
    {name: "Projects", href: "#projects"},
    {name: "Skills", href: "#skills"},
    {name: "Contact", href: "#contact"},
];

const notesItem = { name: "Notes and Resources", to: "/school-notes" };

export const Navbar = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const mobileMenuRef = useRef(null);
  const location = useLocation();
  const portfolioHref = (href) =>
    location.pathname === "/" ? href : `/${href}`;

  useEffect(() => {
    const handleScroll = () => {
        setIsScrolled(window.scrollY > 0);
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
    },[]);

  useEffect(() => {
    if (isMenuOpen) {
      document.body.style.overflow = "hidden";
      if (mobileMenuRef.current) mobileMenuRef.current.scrollTop = 0;
    } else {
      document.body.style.overflow = "";
    }

    return () => {
      document.body.style.overflow = "";
    };
  }, [isMenuOpen]);

  return (
    <nav 
      className={cn(
        "fixed w-full z-[70] transition-all duration-300", 
        isScrolled ? "py-3 bg-background/80 backdrop-blur-md shadow-xs" : "py-5"
        )} 
    >
      <div className="container relative z-[80] flex items-center justify-between">
        <a 
          className="text-xl font-bold text-primary flex items-center"
          href="#hero" 
        >
          <span className="relative z-10">
            <span className="text-glow text-foreground"> Edward Kairui Lin </span>
          </span>
        </a>

        {/* desktop nav */}
        <div className="hidden md:flex items-center space-x-8">
          {navItems.map((item, key) => (
            <a 
              key={key} 
              href={portfolioHref(item.href)}
              className="text-foreground/80 hover:text-primary transition-colors duration-300"
            >
              {item.name}
            </a>
          ))}
          <Link
            to={notesItem.to}
            className="text-foreground/80 hover:text-primary transition-colors duration-300"
          >
            {notesItem.name}
          </Link>
          <ThemeToggle inNavbar />
        </div>

        {/* mobile nav */}
        
        <div className="flex items-center gap-1 md:hidden">
          <ThemeToggle inNavbar />
          <button 
            onClick={() => setIsMenuOpen((prev) => !prev)}
            className="p-2 text-foreground"
            aria-label={isMenuOpen ? "Close Menu" : "Open Menu"}
          >
            {isMenuOpen ? <X size={24} /> : <Menu size={24} />}{" "}
          </button>
        </div>

        <div 
          ref={mobileMenuRef}
          className={cn(
            "fixed inset-0 z-[60] h-[100dvh] overflow-y-auto bg-background md:hidden",
            "transition-opacity duration-300",
            isMenuOpen 
              ? "opacity-100 pointer-events-auto" 
              : "opacity-0 pointer-events-none"
            )}
        >
          <div className="flex min-h-[100dvh] flex-col items-center justify-center gap-6 px-6 py-24 text-xl">
            {navItems.map((item, key) => (
              <a 
                key={key} 
                href={portfolioHref(item.href)}
                className="text-foreground/80 hover:text-primary transition-colors duration-300"
                onClick={() => setIsMenuOpen(false)}
              >
                {item.name}
              </a>
            ))}
            <Link
              to={notesItem.to}
              className="text-foreground/80 hover:text-primary transition-colors duration-300"
              onClick={() => setIsMenuOpen(false)}
            >
              {notesItem.name}
            </Link>
          </div>
        </div>
      </div>
    </nav>
  );
};