// SocialsCard.jsx (Original Code Restored)
import { Phone, Mail, Github, Linkedin, Instagram, Twitter } from "lucide-react";

export default function SocialsCard() {
    return (
        <div className="w-full h-full max-w-md lg:max-w-none bg-white dark:bg-neutral-900 rounded-2xl shadow-lg p-6 border border-neutral-200 dark:border-neutral-800">
            <h2 className="text-2xl font-bold text-teal-900 dark:text-teal-300 mb-4 text-center">
                Connect With Me
            </h2>
            <p className="text-neutral-600 dark:text-neutral-400 mb-6 text-center">
                Reach out through any of the channels below.
            </p>

            <div className="space-y-4">
                <a href="tel:+254757611486" className="flex items-center gap-3 p-3 rounded-lg hover:bg-teal-50 dark:hover:bg-neutral-800 transition">
                    <Phone className="w-5 h-5 text-teal-700" />
                    <span>Call Me: +254 757 611 486</span>
                </a>
                <a href="mailto:peteronhoke62@gmail.com" className="flex items-center gap-3 p-3 rounded-lg hover:bg-teal-50 dark:hover:bg-neutral-800 transition">
                    <Mail className="w-5 h-5 text-teal-700" />
                    <span>Email Me</span>
                </a>
                <a href="https://github.com/hazzy-19" target="_blank" className="flex items-center gap-3 p-3 rounded-lg hover:bg-teal-50 dark:hover:bg-neutral-800 transition">
                    <Github className="w-5 h-5 text-teal-700" />
                    <span>GitHub</span>
                </a>
                <a href="https://linkedin.com/in/peteronchoke" target="_blank" className="flex items-center gap-3 p-3 rounded-lg hover:bg-teal-50 dark:hover:bg-neutral-800 transition">
                    <Linkedin className="w-5 h-5 text-teal-700" />
                    <span>LinkedIn</span>
                </a>
                <a href="https://instagram.com/_any_ona" target="_blank" className="flex items-center gap-3 p-3 rounded-lg hover:bg-teal-50 dark:hover:bg-neutral-800 transition">
                    <Instagram className="w-5 h-5 text-teal-700" />
                    <span>Instagram</span>
                </a>
                <a href="https://x.com/hazzy-18" target="_blank" className="flex items-center gap-3 p-3 rounded-lg hover:bg-teal-50 dark:hover:bg-neutral-800 transition">
                    <Twitter className="w-5 h-5 text-teal-700" />
                    <span>Twitter/X</span>
                </a>
            </div>
        </div>
    );
}