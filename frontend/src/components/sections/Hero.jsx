import React from "react";
import { motion } from "framer-motion";
import { ArrowRight, Download } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Link } from "react-scroll";
import heroimage from "../img/ps1.jpeg";

export default function Hero() {
    return (
        <section id="home" className="relative min-h-screen flex items-center pt-20 overflow-hidden bg-neutral-50 dark:bg-neutral-950">

            {/* <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-teal-600 rounded-full -translate-y-1/2 translate-x-1/2" /> */}
            {/* <div className="absolute bottom-0 left-0 w-[500px] h-[500px] bg-blue-500 rounded-full translate-y-1/2 -translate-x-1/2" /> */}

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
                    <div className="relative w-full aspect-square max-w-[500px] mx-auto">

                        <div className="absolute inset-0 bg-gradient-to-tr from-teal-500 to-blue-600 rounded-[2rem] rotate-3 opacity-20 blur-lg" />
                        <div className="absolute inset-0 bg-neutral-200 dark:bg-neutral-800 rounded-[2rem] border border-white/20 shadow-2xl overflow-hidden flex items-center justify-center">
                            <span className="text-neutral-400 font-medium"><img src={heroimage} alt="heroimage" /></span>
                        </div>
                    </div>
                </motion.div>
            </div>
        </section>
    );
}
