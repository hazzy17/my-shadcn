import React from "react";
import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import profilePic from "../img/hero-profile.jpeg";

export default function Hero() {
    return (
        <section id="home" className="relative min-h-[90vh] flex items-center justify-center pt-24 bg-[url('/page-bg.jpeg')] bg-cover bg-center bg-no-repeat overflow-hidden">
            <div className="container mx-auto px-6 py-12 relative z-10">
                <div className="grid lg:grid-cols-12 gap-12 lg:gap-10 items-stretch">
                    
                    {/* Left Column - Text Details */}
                    <motion.div
                        initial={{ opacity: 0, y: 30 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.6 }}
                        className="lg:col-span-6 flex flex-col justify-center items-center lg:items-start text-center lg:text-left space-y-6 py-6"
                    >
                        <div className="inline-flex items-center px-4 py-1.5 border border-neutral-200 bg-white text-neutral-800 rounded-full text-xs font-bold uppercase tracking-wider font-display shadow-sm">
                            Available for Work
                        </div>
                        
                        <h1 className="text-4xl sm:text-5xl md:text-6xl lg:text-[3.8rem] xl:text-[4.8rem] font-extrabold font-display tracking-tight text-neutral-900 leading-[1.1] max-w-3xl">
                            Hi, I am <span className="text-[#0d5e65]">Peter Anyona</span>, a Full-Stack Engineer.
                        </h1>
                        
                        <p className="text-base sm:text-lg md:text-xl text-neutral-600 font-sans leading-relaxed max-w-2xl">
                            I design and engineer full-stack web applications — from clean frontends to performant APIs and database architectures. I've shipped real products including fintech apps with M-Pesa integration and monetization platforms.
                        </p>
                        
                        <div className="flex flex-col sm:flex-row gap-4 w-full sm:w-auto pt-2">
                            <a href="#contact" className="w-full sm:w-auto">
                                <Button className="w-full sm:w-auto bg-[#0d5e65] hover:bg-[#094247] text-white hover:text-white rounded-full font-semibold px-8 h-12 transition-colors flex items-center justify-center gap-2 border border-[#0d5e65] shadow-sm">
                                    Hire Me <ArrowRight className="w-4 h-4" />
                                </Button>
                            </a>
                            <a href="#projects" className="w-full sm:w-auto">
                                <Button className="w-full sm:w-auto border border-neutral-950 bg-transparent text-neutral-950 hover:bg-neutral-950 hover:text-white rounded-full font-semibold px-8 h-12 transition-colors flex items-center justify-center gap-2 shadow-sm">
                                    View Work
                                </Button>
                            </a>
                        </div>
                    </motion.div>
                    
                    {/* Right Column - Profile Image & Quote Card */}
                    <motion.div
                        initial={{ opacity: 0, scale: 0.95 }}
                        animate={{ opacity: 1, scale: 1 }}
                        transition={{ duration: 0.6, delay: 0.2 }}
                        className="lg:col-span-6 flex justify-center items-center w-full"
                    >
                        <div className="relative w-full max-w-[440px] sm:max-w-[480px] md:max-w-[540px] lg:max-w-none lg:w-full lg:h-full min-h-[440px] lg:min-h-[480px] aspect-square lg:aspect-auto rounded-[2.5rem] overflow-hidden border border-neutral-200 shadow-md bg-neutral-950 flex flex-col justify-between">
                            
                            {/* Profile Image with Teal Overlay */}
                            <img
                                src={profilePic}
                                alt="Peter Anyona"
                                className="absolute inset-0 w-full h-full object-cover grayscale opacity-45 mix-blend-luminosity hover:grayscale-0 hover:opacity-65 transition-all duration-700 ease-out"
                            />
                            <div className="absolute inset-0 bg-gradient-to-t from-teal-950/90 via-[#0d5e65]/35 to-teal-800/10 pointer-events-none" />
                            
                            {/* Glassmorphic Animated Quote Overlay */}
                            <div className="absolute bottom-6 left-6 right-6 bg-white/10 backdrop-blur-md border border-white/20 p-6 rounded-2xl overflow-hidden shadow-lg select-none">
                                <span className="absolute -top-4 -left-2 text-7xl font-serif text-green-300/25 pointer-events-none">“</span>
                                
                                <motion.div 
                                    animate={{ y: [0, -4, 0] }}
                                    transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
                                    className="relative z-10 overflow-hidden"
                                >
                                    <p className="text-[clamp(1.1rem,2vw,1.4rem)] font-extrabold text-white leading-tight tracking-tight overflow-hidden line-clamp-2">
                                        Lovely by design.<br />
                                        Powerful by default.
                                    </p>
                                    <p className="text-[10px] font-bold text-teal-200 mt-1 uppercase tracking-wider font-display">
                                        Design Philosophy
                                    </p>
                                </motion.div>
                            </div>
                        </div>
                    </motion.div>
                    
                </div>
            </div>
        </section>
    );
}
