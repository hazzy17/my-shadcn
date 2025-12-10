"use client"

import { useState, useEffect } from "react"
import { Moon, Sun, Menu, X, Phone } from "lucide-react"

export default function Header() {
    const [darkMode, setDarkMode] = useState(false)
    const [mobileOpen, setMobileOpen] = useState(false)

    useEffect(() => {
        if (darkMode) {
            document.documentElement.classList.add("dark")
        } else {
            document.documentElement.classList.remove("dark")
        }
    }, [darkMode])

    return (
        <header className="bg-slate-50 dark:bg-slate-950 border-b border-slate-200 dark:border-slate-800 sticky top-0 z-50 transition-colors">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="flex items-center justify-between h-16">

                    {/* Logo */}
                    <div className="flex items-center gap-2">
                        <div className="w-12 h-12 bg-gradient-to-br from-teal-800 to-teal-900 rounded-full flex items-center justify-center shadow-md">
                            <span className="text-white font-bold text-sm">Group Neo</span>
                        </div>
                    </div>

                    {/* Navigation - Desktop */}
                    <nav className="hidden md:flex items-center gap-6">
                        {["About Me", "Projects", "Contact"].map((link) => (
                            <a
                                key={link}
                                href={`#${link.toLowerCase().replace(/ /g, "-")}`}
                                className="px-3 py-2 rounded-md font-medium text-slate-700 dark:text-slate-300 hover:text-teal-400 dark:hover:text-teal-400 hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors"
                            >
                                {link}
                            </a>
                        ))}
                    </nav>

                    {/* Right Actions */}
                    <div className="flex items-center gap-3">
                        {/* Call button */}
                        <a
                            href="tel:0757611486"
                            className="inline-flex items-center gap-2 bg-teal-800 hover:bg-teal-900 text-white px-4 py-2 rounded-lg font-medium shadow-md transition-colors"
                        >
                            <Phone className="w-4 h-4" />
                            Call
                        </a>

                        {/* Dark mode toggle */}
                        <button
                            aria-label="Toggle theme"
                            onClick={() => setDarkMode(!darkMode)}
                            className="p-2 rounded-lg text-slate-500 hover:text-teal-400 dark:hover:text-teal-400 transition-colors"
                        >
                            {darkMode ? <Sun className="w-5 h-5" /> : <Moon className="w-5 h-5" />}
                        </button>

                        {/* Mobile menu button */}
                        <button
                            aria-label="Toggle menu"
                            onClick={() => setMobileOpen(!mobileOpen)}
                            className="md:hidden p-2 rounded-lg text-slate-500 hover:text-teal-400 dark:hover:text-teal-400 transition-colors"
                        >
                            {mobileOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
                        </button>
                    </div>
                </div>
            </div>

            {/* Mobile Menu */}
            {mobileOpen && (
                <nav className="md:hidden bg-slate-50 dark:bg-slate-950 border-t border-slate-200 dark:border-slate-800 animate-slideDown transition-colors">
                    <div className="px-4 py-4 flex flex-col gap-3">
                        {["About Me", "Projects", "Contact"].map((link) => (
                            <a
                                key={link}
                                href={`#${link.toLowerCase().replace(/ /g, "-")}`}
                                onClick={() => setMobileOpen(false)}
                                className="px-3 py-2 rounded-md font-medium text-slate-700 dark:text-slate-300 hover:text-teal-400 dark:hover:text-teal-400 hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors"
                            >
                                {link}
                            </a>
                        ))}

                        {/* Call button */}
                        <a
                            href="tel:0757611486"
                            className="inline-flex items-center gap-2 bg-teal-800 hover:bg-teal-900 text-white px-4 py-2 rounded-lg font-medium shadow-md transition-colors mt-2"
                        >
                            <Phone className="w-4 h-4" />
                            Call
                        </a>
                    </div>
                </nav>
            )}
        </header>
    )
}
