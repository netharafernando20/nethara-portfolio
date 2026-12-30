
import { Heart, ArrowUpRight, Sparkles } from "lucide-react";
import "./Navbar.css";

const navItems = [
  { label: "Home", href: "#home" },
  { label: "About", href: "#about" },
  { label: "Skills", href: "#skills" },
  { label: "Projects", href: "#projects" },
  { label: "Education", href: "#education" },
];

function Navbar() {
  return (
    <nav className="navbar" aria-label="Main navigation">
      <a href="#home" className="nav-logo" aria-label="Nethara - Home">
        <span className="nav-logo-text">nethara</span>
        <span className="nav-logo-dot">.</span>
        <Heart className="nav-logo-heart" size={15} />
      </a>

      <div className="nav-links">
        {navItems.map((item) => (
          <a key={item.href} href={item.href}>
            {item.label}
          </a>
        ))}
      </div>

      <a href="#contact" className="nav-contact">
        <Sparkles size={14} />
        <span>Let's Connect</span>
        <ArrowUpRight size={16} />
      </a>
    </nav>
  );
}

export default Navbar;
