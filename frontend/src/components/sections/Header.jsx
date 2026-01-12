import React, { useState, useEffect } from "react";
import { Link } from "react-scroll";
import { Menu, X } from "lucide-react";
import { cn } from "@/lib/utils";
import { Button } from "@/components/ui/button";
import logo from "../img/logo.png";

export default function Header() {
    const [isScrolled, setIsScrolled] = useState(false);
    const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

    useEffect(() => {
        const handleScroll = () => {
            setIsScrolled(window.scrollY > 50);
        };
        window.addEventListener("scroll", handleScroll);
        return () => window.removeEventListener("scroll", handleScroll);
    }, []);

    const navItems = [
        { name: "Home", to: "home" },
        { name: "Work", to: "projects" },
        { name: "Skills", to: "skills" },
        { name: "About", to: "about" },
    ];

    return (
        <header
            className={cn(
                "fixed top-0 left-0 right-0 z-50 transition-all duration-300 border-b",
                isScrolled
                    ? "bg-white/80 dark:bg-black/80 backdrop-blur-md border-neutral-200 dark:border-neutral-800 py-3"
                    : "bg-white border-transparent py-5"
            )}
        >
            <div className="container mx-auto px-6 flex items-center justify-between">
                <div className="flex items-center gap-2">
                    <div className="flex items-center justify-center w-10 h-10 rounded-full bg-black dark:bg-white text-white dark:text-black font-bold text-xl">
                        <img src={logo} alt="logo" className="w-full h-full object-cover" />
                    </div>
                    <span className="text-xl font-bold dark:text-white tracking-tight">Peter Anyona</span>
                </div>

                {/* Desktop Nav */}
                <nav className="hidden md:flex items-center gap-8">
                    {navItems.map((item) => (
                        <Link
                            key={item.name}
                            to={item.to}
                            smooth={true}
                            duration={500}
                            spy={true}
                            offset={-70} // Adjust for header height
                            className="text-sm font-medium text-neutral-600 dark:text-neutral-400 hover:text-teal-600 dark:hover:text-teal-400 cursor-pointer transition-colors"
                            activeClass="text-teal-600 dark:text-teal-400 font-semibold"
                        >
                            {item.name}
                        </Link>
                    ))}
                    <Link to="contact" smooth={true} duration={500} offset={-70}>
                        <Button variant="default" className="bg-teal-600 hover:bg-teal-700 text-white rounded-full px-6">
                            Contact Me
                        </Button>
                    </Link>
                </nav>

                {/* Mobile Menu Toggle */}
                <button
                    className="md:hidden text-neutral-800 dark:text-neutral-200"
                    onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
                >
                    {mobileMenuOpen ? <X /> : <Menu />}
                </button>

                {/* Mobile Nav Overlay */}
                {mobileMenuOpen && (
                    <div className="absolute top-full left-0 w-full bg-white dark:bg-neutral-900 border-b border-neutral-200 dark:border-neutral-800 p-6 flex flex-col gap-4 shadow-xl md:hidden">
                        {navItems.map((item) => (
                            <Link
                                key={item.name}
                                to={item.to}
                                smooth={true}
                                duration={500}
                                offset={-70}
                                className="text-lg font-medium text-neutral-800 dark:text-neutral-200"
                                onClick={() => setMobileMenuOpen(false)}
                            >
                                {item.name}
                            </Link>
                        ))}
                        <Link to="contact" smooth={true} duration={500} onClick={() => setMobileMenuOpen(false)}>
                            <Button className="w-full bg-teal-600 hover:bg-teal-700 text-white">Contact Me</Button>
                        </Link>
                    </div>
                )}
            </div>
        </header>
    );
}
