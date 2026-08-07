import { useState, useEffect } from "react";
import { Menu, X, Leaf, ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useNavigate, useLocation } from "react-router-dom";

const navLinks = [
  { to: "/about", label: "About" },
  { to: "/about#vision", label: "Vision" },
  { to: "/about#mission", label: "Mission" },
  { to: "/our-work", label: "Our Work" },
  { to: "/our-work#environment-day", label: "Events" },
  { to: "/gallery", label: "Gallery" },
  { to: "/#updates", label: "Updates" },
  { to: "#contact", label: "Contact" },
];

const Header = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const navigate = useNavigate();
  const location = useLocation();

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const handleNavClick = (to: string) => {
    setIsMobileMenuOpen(false);
    if (to.startsWith("#")) {
      const element = document.getElementById(to.replace("#", ""));
      if (element) {
        element.scrollIntoView({ behavior: "smooth", block: "start" });
      }
    } else if (to.includes("#")) {
      const [path, hash] = to.split("#");
      if (location.pathname === path) {
        const element = document.getElementById(hash);
        if (element) {
          element.scrollIntoView({ behavior: "smooth", block: "start" });
        }
      } else {
        navigate(to);
      }
    } else {
      if (location.pathname === to) {
        window.scrollTo({ top: 0, behavior: "smooth" });
      } else {
        navigate(to);
      }
    }
  };

  return (
    <header className="sticky top-0 left-0 right-0 z-50 px-3 sm:px-4 md:px-8 pt-4 md:pt-6 pb-2">
      <div className="container-wide">
        <nav
          className={`relative flex items-center justify-between bg-white rounded-[1.5rem] md:rounded-[1.75rem] pl-4 pr-3 md:pl-6 md:pr-3 py-2.5 md:py-3 transition-shadow duration-500 ${
            isScrolled ? "shadow-card" : "shadow-soft"
          }`}
        >
          {/* Logo */}
          <a
            href="/"
            className="flex items-center gap-3 group"
            onClick={(e) => {
              e.preventDefault();
              if (location.pathname === "/") {
                window.scrollTo({ top: 0, behavior: "smooth" });
              } else {
                navigate("/");
              }
            }}
          >
            <div className="w-9 h-9 md:w-10 md:h-10 shrink-0 rounded-full bg-secondary/70 flex items-center justify-center group-hover:bg-secondary transition-colors">
              <Leaf className="w-[17px] h-[17px] md:w-[18px] md:h-[18px] text-forest-deep" />
            </div>
            <div className="flex flex-col justify-center min-w-0">
              <span className="font-display text-[14px] sm:text-[15px] md:text-[17px] font-bold text-brown-deep tracking-[0.02em] leading-none whitespace-nowrap">
                ECHOES OF POBA
              </span>
              <span className="text-[8px] md:text-[9px] text-brown-light tracking-[0.12em] md:tracking-[0.16em] uppercase leading-none mt-1 truncate">
                Rooted in Purpose, Growing Impact
              </span>
            </div>
          </a>

          {/* Desktop Navigation */}
          <div className="hidden lg:flex items-center gap-6 xl:gap-8">
            <div className="flex items-center gap-5 xl:gap-7">
              {navLinks.map((link) => (
                <button
                  key={link.to}
                  onClick={() => handleNavClick(link.to)}
                  className="text-[13px] xl:text-[13.5px] font-medium text-foreground/75 hover:text-forest-deep transition-colors duration-300 relative after:absolute after:-bottom-1 after:left-0 after:w-0 after:h-[1.5px] after:bg-forest-deep after:transition-all after:duration-300 hover:after:w-full"
                >
                  {link.label}
                </button>
              ))}
            </div>
            <Button
              onClick={() => handleNavClick("/volunteer")}
              className="bg-forest-deep text-cream hover:bg-forest-deep/90 font-medium px-5 rounded-full text-[13px] flex items-center gap-2 h-10"
            >
              Get Involved
              <ArrowRight className="w-[15px] h-[15px]" />
            </Button>
          </div>

          {/* Mobile Menu Button */}
          <button
            className="lg:hidden p-2"
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            aria-label="Toggle menu"
          >
            {isMobileMenuOpen ? (
              <X className="w-6 h-6 text-foreground" />
            ) : (
              <Menu className="w-6 h-6 text-foreground" />
            )}
          </button>

          {/* Mobile Menu */}
          <div
            className={`lg:hidden absolute left-0 right-0 top-[calc(100%+0.5rem)] bg-white rounded-[1.5rem] shadow-elevated transition-all duration-300 ${
              isMobileMenuOpen
                ? "max-h-[calc(100vh-7rem)] opacity-100 overflow-y-auto"
                : "max-h-0 opacity-0 overflow-hidden pointer-events-none"
            }`}
          >
            <div className="p-5 sm:p-6 space-y-1">
              {navLinks.map((link) => (
                <button
                  key={link.to}
                  onClick={() => handleNavClick(link.to)}
                  className="block w-full text-left text-foreground font-medium py-2.5 hover:text-forest-deep transition-colors"
                >
                  {link.label}
                </button>
              ))}

              <Button
                className="w-full mt-4 bg-forest-deep text-cream rounded-full flex items-center justify-center gap-2 h-11"
                onClick={() => handleNavClick("/volunteer")}
              >
                Get Involved
                <ArrowRight className="w-4 h-4" />
              </Button>
            </div>
          </div>
        </nav>
      </div>
    </header>
  );
};

export default Header;
