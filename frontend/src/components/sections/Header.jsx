import React, { useState, useEffect } from "react";
import { Menu, X, Download } from "lucide-react";
import { Button } from "@/components/ui/button";

const navItems = [
    { name: "Home", href: "#home" },
    { name: "Skills", href: "#skills" },
    { name: "Projects", href: "#projects" },
    { name: "About", href: "#about" },
    { name: "Contact", href: "#contact" },
];

export default function Header() {
    const [isOpen, setIsOpen] = useState(false);
    const [scrolled, setScrolled] = useState(false);

    useEffect(() => {
        const handleScroll = () => {
            if (window.scrollY > 20) {
                setScrolled(true);
            } else {
                setScrolled(false);
            }
        };
        window.addEventListener("scroll", handleScroll);
        return () => window.removeEventListener("scroll", handleScroll);
    }, []);

    return (
        <header
            className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
                scrolled
                    ? "bg-white/95 backdrop-blur-md border-b border-neutral-200/80 py-4 shadow-sm"
                    : "bg-white/80 backdrop-blur-sm py-5"
            }`}
        >
            <nav className="container mx-auto px-6 flex justify-between items-center">
                {/* Logo */}
                <a href="#home" className="flex items-center gap-2.5 text-xl font-bold font-display tracking-tight text-neutral-900">
                    <img src="/logo.jpg" alt="Logo" className="w-8 h-8 rounded-lg object-cover border border-neutral-200" />
                    <span>Peter Anyona</span>
                </a>

                {/* Desktop Navigation */}
                <div className="hidden md:flex items-center gap-8">
                    {navItems.map((item) => (
                        <a
                            key={item.name}
                            href={item.href}
                            className="text-sm font-semibold font-sans text-neutral-600 hover:text-[#0d5e65] transition-colors"
                        >
                            {item.name}
                        </a>
                    ))}
                    
                    <a href="/peter-anyona-cv.pdf" download="Peter_Anyona_CV.pdf">
                        <Button className="bg-[#0d5e65] hover:bg-[#114b50] text-white hover:text-white rounded-full font-semibold px-5 transition-colors">
                            Resume <Download className="w-4 h-4 ml-1.5" />
                        </Button>
                    </a>
                </div>

                {/* Mobile Menu Button */}
                <div className="md:hidden flex items-center gap-4">
                    <button
                        onClick={() => setIsOpen(!isOpen)}
                        className="p-2 text-neutral-600 hover:text-neutral-900 focus:outline-none"
                    >
                        {isOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
                    </button>
                </div>
            </nav>

            {/* Mobile Navigation Dropdown */}
            {isOpen && (
                <div className="md:hidden bg-white border-b border-neutral-200 py-6 px-6 absolute top-full left-0 right-0 shadow-lg space-y-4">
                    <div className="flex flex-col gap-4">
                        {navItems.map((item) => (
                            <a
                                key={item.name}
                                href={item.href}
                                onClick={() => setIsOpen(false)}
                                className="text-base font-semibold font-sans text-neutral-600 hover:text-[#0d5e65] py-2 transition-colors border-b border-neutral-50/50"
                            >
                                {item.name}
                            </a>
                        ))}
                        <a href="/peter-anyona-cv.pdf" download="Peter_Anyona_CV.pdf" onClick={() => setIsOpen(false)}>
                            <Button className="w-full bg-[#0d5e65] hover:bg-[#114b50] text-white hover:text-white rounded-full font-semibold justify-center py-5 transition-colors">
                                Resume <Download className="w-4 h-4 ml-1.5" />
                            </Button>
                        </a>
                    </div>
                </div>
            )}
        </header>
    );
}
