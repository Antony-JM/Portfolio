import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { Menu, X } from "lucide-react";

const NAV_LINKS = [
  { label: "Home", to: "/#home", testid: "nav-link-home" },
  { label: "About", to: "/#about", testid: "nav-link-about" },
  { label: "Work", to: "/#work", testid: "nav-link-work" },
  { label: "Contact", to: "/#contact", testid: "nav-link-contact" },
];

export const Navbar = () => {
  const [open, setOpen] = useState(false);

  useEffect(() => {
    if (open) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "";
    }
    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  return (
    <>
      <nav
        data-testid="main-navbar"
        className="fixed top-0 left-0 w-full z-50 backdrop-blur-2xl bg-[#030303]/60 border-b border-white/5 px-6 py-5 md:px-12 flex justify-between items-center"
      >
        <Link
          to="/#home"
          data-testid="nav-logo"
          className="font-sans font-black text-2xl tracking-tighter text-white cursor-pointer hover:text-[#00E5FF] transition-colors duration-300 relative"
        >
          AM
          <span className="absolute -right-2 top-1 w-1.5 h-1.5 rounded-full bg-[#00E5FF] shadow-[0_0_12px_#00E5FF]" />
        </Link>

        {/* Desktop links */}
        <ul className="hidden md:flex items-center gap-10">
          {NAV_LINKS.map((link) => (
            <li key={link.label}>
              <Link
                to={link.to}
                data-testid={link.testid}
                className="font-mono text-xs uppercase tracking-[0.2em] text-[#8A8A93] hover:text-[#00E5FF] transition-colors duration-300 relative group"
              >
                {link.label}
                <span className="absolute left-0 -bottom-1 w-0 h-px bg-[#00E5FF] transition-all duration-300 group-hover:w-full" />
              </Link>
            </li>
          ))}
        </ul>

        {/* Mobile menu toggle */}
        <button
          data-testid="nav-mobile-toggle"
          aria-label={open ? "Close menu" : "Open menu"}
          onClick={() => setOpen((v) => !v)}
          className="md:hidden text-white hover:text-[#00E5FF] transition-colors p-2 -mr-2"
        >
          {open ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
        </button>
      </nav>

      {/* Mobile fullscreen overlay */}
      <div
        data-testid="nav-mobile-overlay"
        className={`fixed inset-0 z-40 md:hidden bg-[#030303]/95 backdrop-blur-2xl transition-all duration-500 ${
          open
            ? "opacity-100 pointer-events-auto"
            : "opacity-0 pointer-events-none"
        }`}
      >
        <ul className="h-full flex flex-col items-center justify-center gap-10">
          {NAV_LINKS.map((link, i) => (
            <li
              key={link.label}
              style={{
                transitionDelay: open ? `${i * 60 + 80}ms` : "0ms",
              }}
              className={`transition-all duration-500 ${
                open ? "opacity-100 translate-y-0" : "opacity-0 translate-y-4"
              }`}
            >
              <Link
                to={link.to}
                data-testid={`${link.testid}-mobile`}
                onClick={() => setOpen(false)}
                className="font-mono text-sm uppercase tracking-[0.3em] text-white hover:text-[#00E5FF] transition-colors duration-300"
              >
                {link.label}
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </>
  );
};

export default Navbar;
