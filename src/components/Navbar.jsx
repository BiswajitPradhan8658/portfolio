import { useState, useEffect } from "react";

const navLinks = [
    { label: "Home", href: "#home" },
    { label: "About", href: "#about" },
    { label: "Experience", href: "#experience" },
    { label: "Skills", href: "#skills" },
    { label: "Projects", href: "#projects" },
    { label: "Contact", href: "#contact" },
];

export default function Navbar() {
    const [isScrolled, setIsScrolled] = useState(false);
    const [menuOpen, setMenuOpen] = useState(false);
    const [activeSection, setActiveSection] = useState("home");

    /* ── Shadow on scroll ── */
    useEffect(() => {
        const handleScroll = () => setIsScrolled(window.scrollY > 10);
        window.addEventListener("scroll", handleScroll, { passive: true });
        return () => window.removeEventListener("scroll", handleScroll);
    }, []);

    /* ── Highlight active nav link via IntersectionObserver ── */
    useEffect(() => {
        const sectionIds = navLinks.map((l) => l.href.slice(1));
        const observers = sectionIds.map((id) => {
            const el = document.getElementById(id);
            if (!el) return null;
            const obs = new IntersectionObserver(
                ([entry]) => {
                    if (entry.isIntersecting) setActiveSection(id);
                },
                { threshold: 0.4 }
            );
            obs.observe(el);
            return obs;
        });
        return () => observers.forEach((obs) => obs?.disconnect());
    }, []);

    /* ── Smooth scroll helper ── */
    const handleNavClick = (e, href) => {
        e.preventDefault();
        setMenuOpen(false);
        const target = document.querySelector(href);
        if (target) target.scrollIntoView({ behavior: "smooth" });
    };

    return (
        <nav
            className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${isScrolled
                ? "bg-gray-900/95 backdrop-blur-md shadow-lg shadow-black/20"
                : "bg-transparent"
                }`}
        >
            <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="flex items-center justify-between h-16">

                    {/* ── Logo ── */}
                    <a
                        href="#home"
                        onClick={(e) => handleNavClick(e, "#home")}
                        className="text-2xl font-extrabold tracking-tight bg-gradient-to-r from-violet-400 to-pink-400 bg-clip-text text-transparent select-none"
                    >
                        Biswajit
                    </a>

                    {/* ── Desktop menu ── */}
                    <ul className="hidden md:flex items-center gap-1">
                        {navLinks.map(({ label, href }) => {
                            const isActive = activeSection === href.slice(1);
                            return (
                                <li key={label}>
                                    <a
                                        href={href}
                                        onClick={(e) => handleNavClick(e, href)}
                                        className={`relative px-4 py-2 rounded-full text-sm font-medium transition-all duration-200 group
                      ${isActive
                                                ? "text-white"
                                                : "text-gray-400 hover:text-white"
                                            }`}
                                    >
                                        {/* Active pill */}
                                        {isActive && (
                                            <span className="absolute inset-0 rounded-full bg-gradient-to-r from-violet-500/30 to-pink-500/30 border border-violet-500/40" />
                                        )}
                                        {/* Hover pill (non-active) */}
                                        <span className="absolute inset-0 rounded-full bg-white/5 opacity-0 group-hover:opacity-100 transition-opacity duration-200" />
                                        <span className="relative">{label}</span>
                                    </a>
                                </li>
                            );
                        })}
                    </ul>

                    {/* ── Hamburger (mobile) ── */}
                    <button
                        onClick={() => setMenuOpen((prev) => !prev)}
                        className="md:hidden flex flex-col justify-center items-center w-10 h-10 gap-1.5 rounded-lg hover:bg-white/10 transition-colors duration-200 focus:outline-none"
                        aria-label="Toggle menu"
                        aria-expanded={menuOpen}
                    >
                        <span
                            className={`block h-0.5 w-6 bg-gray-300 rounded transition-all duration-300 origin-center ${menuOpen ? "rotate-45 translate-y-2" : ""
                                }`}
                        />
                        <span
                            className={`block h-0.5 w-6 bg-gray-300 rounded transition-all duration-300 ${menuOpen ? "opacity-0 scale-x-0" : ""
                                }`}
                        />
                        <span
                            className={`block h-0.5 w-6 bg-gray-300 rounded transition-all duration-300 origin-center ${menuOpen ? "-rotate-45 -translate-y-2" : ""
                                }`}
                        />
                    </button>
                </div>
            </div>

            {/* ── Mobile drawer ── */}
            <div
                className={`md:hidden overflow-hidden transition-all duration-300 ease-in-out ${menuOpen ? "max-h-96 opacity-100" : "max-h-0 opacity-0"
                    }`}
            >
                <ul className="flex flex-col px-4 pb-4 gap-1 bg-gray-900/95 backdrop-blur-md border-t border-white/10">
                    {navLinks.map(({ label, href }) => {
                        const isActive = activeSection === href.slice(1);
                        return (
                            <li key={label}>
                                <a
                                    href={href}
                                    onClick={(e) => handleNavClick(e, href)}
                                    className={`block px-4 py-3 rounded-xl text-sm font-medium transition-all duration-200 ${isActive
                                        ? "bg-gradient-to-r from-violet-500/20 to-pink-500/20 text-white border border-violet-500/30"
                                        : "text-gray-400 hover:text-white hover:bg-white/5"
                                        }`}
                                >
                                    {label}
                                </a>
                            </li>
                        );
                    })}
                </ul>
            </div>
        </nav>
    );
}
