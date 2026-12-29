import { Button } from "@/components/ui/button";
import { useState, useEffect } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import { Menu, X } from "lucide-react";

type BotpressWindow = Window & {
  botpress?: {
    open?: () => void;
  };
  botpressWebChat?: {
    open?: () => void;
  };
};

const navItems = [
  { id: "projects", label: "Projects" },
  { id: "about", label: "About" },
  { id: "experience", label: "Experience" },
  { id: "ai-assistant", label: "AI Assistant" },
  { id: "contact", label: "Contact" },
];

const Navigation = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [activeSection, setActiveSection] = useState("hero");
  const location = useLocation();
  const navigate = useNavigate();

  useEffect(() => {
    if (location.pathname === "/projects" || location.pathname.startsWith("/projects/")) {
      setActiveSection("projects");
    }
  }, [location.pathname]);

  useEffect(() => {
    let rafId: number | null = null;

    const handleScroll = () => {
      if (rafId !== null) return;
      rafId = requestAnimationFrame(() => {
        rafId = null;
        setIsScrolled(window.scrollY > 40);

        if (location.pathname !== "/") return;

        const sections = ["hero", "projects", "about", "experience", "contact"];
        const scrollPosition = window.scrollY + 120;

        for (const section of sections) {
          const element = document.getElementById(section);
          if (element) {
            const offsetTop = element.offsetTop;
            const offsetBottom = offsetTop + element.offsetHeight;

            if (scrollPosition >= offsetTop && scrollPosition < offsetBottom) {
              setActiveSection(section);
              break;
            }
          }
        }
      });
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    handleScroll();
    return () => {
      window.removeEventListener("scroll", handleScroll);
      if (rafId !== null) cancelAnimationFrame(rafId);
    };
  }, [location.pathname]);

  const scrollToSection = (sectionId: string) => {
    if (location.pathname !== "/") {
      navigate(sectionId === "hero" ? "/" : `/#${sectionId}`);
      setIsMobileMenuOpen(false);
      return;
    }
    document.getElementById(sectionId)?.scrollIntoView({ behavior: "smooth" });
    setIsMobileMenuOpen(false);
  };

  const handleNavClick = (itemId: string) => {
    if (itemId === "ai-assistant") {
      const botpressWindow = window as BotpressWindow;
      const bp = botpressWindow.botpress;
      const bpWebChat = botpressWindow.botpressWebChat;

      if (bp && typeof bp.open === "function") {
        bp.open();
      } else if (bpWebChat && typeof bpWebChat.open === "function") {
        bpWebChat.open();
      } else {
        scrollToSection("contact");
      }
      setIsMobileMenuOpen(false);
    } else {
      scrollToSection(itemId);
    }
  };

  return (
    <header className="fixed inset-x-0 top-0 z-50 px-4 pt-3 transition-all duration-300">
      <div
        className={`mx-auto max-w-6xl rounded-xl border transition-all duration-300 ${
          isScrolled
            ? "border-[#d8caa8] bg-[#fefae0]/92 shadow-md shadow-[#8d5b2d]/10 backdrop-blur-md"
            : "border-[#ccd5ae] bg-[#faedcd]/85 backdrop-blur-md"
        }`}
      >
        <div className="flex h-14 items-center justify-between gap-8 px-5">
          {/* Zone 1: Brand Wordmark */}
          <button
            onClick={() => scrollToSection("hero")}
            className="font-display text-base font-semibold tracking-tight text-[#2a261e] transition-colors hover:text-[#8d5b2d] whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#d4a373] rounded-md px-1"
          >
            Haris Khan
          </button>

          {/* Zone 2: Clean Single-Line Nav Links */}
          <nav
            className="hidden items-center gap-6 md:flex"
            aria-label="Primary navigation"
          >
            {navItems.map((item) => {
              const isActive = activeSection === item.id;
              return (
                <button
                  key={item.id}
                  onClick={() => handleNavClick(item.id)}
                  className={`relative py-1 text-sm font-medium transition-colors duration-200 whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#d4a373] rounded-sm ${
                    isActive
                      ? "text-[#8d5b2d]"
                      : "text-[#4d4739] hover:text-[#2a261e]"
                  }`}
                  aria-current={isActive ? "page" : undefined}
                >
                  {item.label}
                  <span
                    aria-hidden="true"
                    className={`absolute inset-x-0 -bottom-0.5 h-[1.5px] rounded-full bg-[#d4a373] transition-transform duration-200 origin-left ${
                      isActive ? "scale-x-100" : "scale-x-0"
                    }`}
                  />
                </button>
              );
            })}
          </nav>

          {/* Zone 3: Primary CTA */}
          <div className="hidden items-center md:flex shrink-0">
            <Button
              onClick={() => scrollToSection("contact")}
              className="h-9 rounded-lg bg-[#d4a373] px-4 text-sm font-semibold text-[#221d15] transition-all duration-200 hover:bg-[#c6915f] whitespace-nowrap shrink-0"
            >
              Hire Me
            </Button>
          </div>

          {/* Mobile Menu Toggle */}
          <button
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            className="flex h-10 w-10 items-center justify-center rounded-lg border border-[#ccd5ae] bg-[#fefae0] text-[#4d4739] transition-colors hover:text-[#2a261e] md:hidden"
            aria-label={isMobileMenuOpen ? "Close menu" : "Open menu"}
            aria-expanded={isMobileMenuOpen}
          >
            {isMobileMenuOpen ? (
              <X className="h-4 w-4" />
            ) : (
              <Menu className="h-4 w-4" />
            )}
          </button>
        </div>

        {/* Mobile Menu */}
        <div
          className={`overflow-hidden transition-all duration-250 ease-out md:hidden ${
            isMobileMenuOpen
              ? "max-h-96 opacity-100 border-t border-[#d8caa8]"
              : "max-h-0 opacity-0"
          }`}
        >
          <div className="space-y-1 px-4 py-3">
            {navItems.map((item) => {
              const isActive = activeSection === item.id;
              return (
                <button
                  key={item.id}
                  onClick={() => handleNavClick(item.id)}
                  className={`flex min-h-[44px] w-full items-center justify-between rounded-lg px-3 text-left text-sm font-medium transition-colors ${
                    isActive
                      ? "bg-[#e9edc9] text-[#8d5b2d]"
                      : "text-[#4d4739] hover:bg-[#faedcd] hover:text-[#2a261e]"
                  }`}
                >
                  <span>{item.label}</span>
                </button>
              );
            })}

            <div className="pt-2">
              <Button
                onClick={() => scrollToSection("contact")}
                className="min-h-[44px] w-full rounded-lg bg-[#d4a373] text-sm font-semibold text-[#221d15] hover:bg-[#c6915f]"
              >
                Hire Me
              </Button>
            </div>
          </div>
        </div>
      </div>
    </header>
  );
};

export default Navigation;