import React from "react";
import { Github, Twitter, Linkedin, Instagram } from "lucide-react";

export default function Footer() {
    return (
        <footer className="bg-teal-900  py-12 border-t border-neutral-200 dark:border-neutral-800">
            <div className="container mx-auto px-6 flex flex-col md:flex-row justify-between items-center gap-6">
                <div>
                    <span className="text-xl font-bold text-white">Peter Anyona</span>
                    <p className="text-sm text-white mt-2">
                        © {new Date().getFullYear()} Peter Anyona. All rights reserved.
                    </p>
                </div>

                <div className="flex gap-6">
                    <a href="https://github.com/hazzy-19" className="text-white hover:text-teal-600 transition">
                        <Github className="w-5 h-5" />
                    </a>
                    <a href="https://x.com/Ha_zzy18" className="text-white hover:text-teal-600 transition">
                        <Twitter className="w-5 h-5" />
                    </a>
                    <a href="https://www.linkedin.com/in/peter-onchoke" className="text-white hover:text-teal-600 transition">
                        <Linkedin className="w-5 h-5" />
                    </a>
                    <a href="https://www.instagram.com/_any_ona/" className="text-white hover:text-teal-600 transition">
                        <Instagram className="w-5 h-5" />
                    </a>
                </div>
            </div>
        </footer>
    );
}
