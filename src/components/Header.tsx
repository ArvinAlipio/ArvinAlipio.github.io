import { useEffect, useState } from "react";
import { Button } from "@/components/ui/button";
import { Menu, X } from "lucide-react";

const Header = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const navItems = [
    { name: "Home", href: "#hero" },
    { name: "Apps", href: "#apps" },
    { name: "About", href: "#about" },
    { name: "Experience", href: "#experience" },
    { name: "Skills", href: "#skills" },
    { name: "Contact", href: "#contact" },
  ];

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 24);
    };

    window.addEventListener("scroll", handleScroll);
    return () => {
      window.removeEventListener("scroll", handleScroll);
    };
  }, []);

  return (
    <header className="fixed top-0 w-full z-50 px-4 pt-4">
      <div
        className={`mx-auto max-w-6xl rounded-2xl transition-all duration-500 ${
          isScrolled ? "glass-nav" : "border border-white/45 bg-white/55 backdrop-blur-md"
        }`}
      >
        <div className="flex items-center justify-between h-16 md:h-18 px-5 md:px-7">
          <a
            href="#hero"
            className="text-lg md:text-xl font-heading font-bold tracking-[-0.04em] text-foreground"
          >
            Arvin Alipio<span className="text-accent">.</span>
          </a>

          <nav className="hidden md:flex items-center gap-2">
            {navItems.map((item) => (
              <a
                key={item.name}
                href={item.href}
                className="rounded-full px-4 py-2 text-sm font-medium text-muted-foreground transition-all duration-300 hover:bg-white hover:text-accent"
              >
                {item.name}
              </a>
            ))}
            <Button asChild size="sm" className="ml-2 rounded-full bg-accent px-5 text-white shadow-sm hover:bg-accent/90">
              <a href="#resume">Resume</a>
            </Button>
          </nav>

          <Button
            variant="ghost"
            size="icon"
            className="md:hidden rounded-full"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            aria-label="Toggle navigation menu"
          >
            {mobileMenuOpen ? <X size={20} /> : <Menu size={20} />}
          </Button>
        </div>

        <div
          className={`overflow-hidden transition-[max-height,opacity] duration-400 md:hidden ${
            mobileMenuOpen ? "max-h-[420px] opacity-100" : "max-h-0 opacity-0"
          }`}
        >
          <div className="border-t border-white/60 px-5 py-4 flex flex-col gap-3">
            {navItems.map((item) => (
              <a
                key={item.name}
                href={item.href}
                className="rounded-xl px-4 py-3 text-base font-medium text-foreground/85 transition-colors hover:bg-white hover:text-accent"
                onClick={() => setMobileMenuOpen(false)}
              >
                {item.name}
              </a>
            ))}
            <Button asChild className="w-full rounded-xl bg-accent text-white hover:bg-accent/90">
              <a href="#resume" onClick={() => setMobileMenuOpen(false)}>
                Resume
              </a>
            </Button>
          </div>
        </div>
      </div>
    </header>
  );
};

export default Header;
