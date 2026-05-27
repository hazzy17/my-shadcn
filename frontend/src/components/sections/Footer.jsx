import React from "react";
import { Github, Linkedin, Twitter } from "lucide-react";

export default function Footer() {
    return (
        <footer className="py-12 bg-white/90 backdrop-blur-md border-t border-neutral-250">
            <div className="container mx-auto px-6 flex flex-col md:flex-row justify-between items-center gap-6">
                <div>
                    <span className="text-lg font-bold font-display text-neutral-950">
                        Peter<span className="text-[#ff3b5c]">.</span>Anyona
                    </span>
                    <p className="text-sm text-neutral-500 mt-1 font-sans">
                        © {new Date().getFullYear()} Peter Anyona. All rights reserved.
                    </p>
                </div>

                <div className="flex items-center gap-4">
                    {[
                        { icon: Github, href: "https://github.com/hazzy-19" },
                        { icon: Linkedin, href: "https://linkedin.com/in/peter-anyona" },
                        { icon: Twitter, href: "https://twitter.com/peter_anyona" }
                    ].map((social, i) => (
                        <a
                            key={i}
                            href={social.href}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="w-10 h-10 rounded-full bg-neutral-950 hover:bg-neutral-800 flex items-center justify-center text-white hover:scale-105 transition-all duration-300 shadow-sm"
                        >
                            <social.icon className="w-4 h-4 text-white" />
                        </a>
                    ))}
                </div>
            </div>
        </footer>
    );
}
