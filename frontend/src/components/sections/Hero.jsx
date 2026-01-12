import React from "react";
import { motion } from "framer-motion";
import { ArrowRight, Download } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Link } from "react-scroll";
import heroImage from "../img/hero-image.png";
import heroVideo from "../img/hero-video.mp4";

export default function Hero() {
    return (
        <section id="home" className="relative min-h-screen flex items-center pt-20 overflow-hidden bg-neutral-50 dark:bg-neutral-950">

            <div className="container mx-auto px-6 grid lg:grid-cols-2 gap-12 items-center relative z-10">
                <motion.div
                    initial={{ opacity: 0, x: -50 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ duration: 0.8, ease: "easeOut" }}
                    className="space-y-6"
                >
                    <div className="inline-block px-3 py-1 text-teal-700 bg-teal-100 rounded-full text-sm font-medium tracking-wide">
                        Web Developer & Designer
                    </div>
                    <h1 className="text-5xl md:text-6xl lg:text-7xl font-bold tracking-tight text-neutral-900 dark:text-white leading-[1.1]">
                        Turning Ideas Into Reality
                    </h1>
                    <p className="text-lg md:text-xl text-neutral-600 dark:text-neutral-400 max-w-lg leading-relaxed">
                        I build accessible, responsive, and performant web experiences. Let's make your web solution together.
                    </p>

                    <div className="flex flex-wrap gap-4 pt-4">
                        <Link to="projects" smooth={true} duration={500} offset={-70}>
                            <Button size="lg" className="rounded-full bg-teal-900 text-white hover:bg-teal-800 dark:hover:bg-teal-200">
                                View My Work <ArrowRight className="ml-2 w-4 h-4" />
                            </Button>
                        </Link>
                        <a href="http://localhost:8000/download-cv" target="_blank" rel="noopener noreferrer">
                            <Button variant="outline" size="lg" className="rounded-full border-neutral-300 dark:border-neutral-700">
                                Download CV <Download className="ml-2 w-4 h-4" />
                            </Button>
                        </a>
                    </div>
                </motion.div>

                <motion.div
                    initial={{ opacity: 0, scale: 0.8 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ duration: 0.8, delay: 0.2, ease: "easeOut" }}
                    className="relative hidden lg:block"
                >
                    <div className="relative w-full aspect-square max-w-[500px] mx-auto grid grid-rows-2 gap-4">
                        <div className="relative rounded-2xl overflow-hidden shadow-xl border border-white/20">
                            <img src={heroImage} alt="Hero" className="w-full h-full object-cover" />
                        </div>
                        <div className="relative rounded-2xl overflow-hidden shadow-xl border border-white/20">
                            <video src={heroVideo} autoPlay loop muted playsInline className="w-full h-full object-cover" />
                        </div>
                    </div>
                </motion.div>
            </div>
        </section>
    );
}
