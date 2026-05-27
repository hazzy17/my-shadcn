import React from "react";
import { motion } from "framer-motion";
import { Check, Play } from "lucide-react";
import aboutvideo from "../img/about-video.mp4";

export default function About() {
    return (
        <section id="about" className="relative py-24 md:py-32 bg-white/90 backdrop-blur-md overflow-hidden">
            <div className="container mx-auto px-6 grid lg:grid-cols-12 gap-12 lg:gap-16 xl:gap-24 items-center relative z-10">

                {/* Left Side - Video Player Mockup */}
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.6 }}
                    className="relative lg:col-span-6 w-full xl:max-w-[580px]"
                >
                    <div className="relative rounded-2xl overflow-hidden shadow-md border border-neutral-200 bg-neutral-50">
                        {/* Mock Browser Header */}
                        <div className="h-7 bg-neutral-100 border-b border-neutral-200 px-4 flex items-center justify-between">
                            <div className="flex gap-1.5 items-center">
                                <div className="w-2.5 h-2.5 rounded-full bg-red-400" />
                                <div className="w-2.5 h-2.5 rounded-full bg-yellow-400" />
                                <div className="w-2.5 h-2.5 rounded-full bg-green-400" />
                            </div>
                            <div className="text-[10px] font-mono text-neutral-500">profile_overview.mp4</div>
                            <div className="w-8" />
                        </div>

                        {/* Video Element Container */}
                        <div className="aspect-video relative overflow-hidden bg-neutral-900">
                            <div className="absolute inset-0 bg-neutral-950/20 z-10 pointer-events-none" />
                            <div className="absolute inset-0 flex items-center justify-center z-20 cursor-pointer pointer-events-none">
                                <div className="w-14 h-14 bg-white/35 backdrop-blur-sm rounded-full flex items-center justify-center transition-all duration-300 border border-white/40 shadow-sm">
                                    <Play className="w-5 h-5 text-white ml-1 fill-white" />
                                </div>
                            </div>

                            <video
                                src={aboutvideo}
                                autoPlay
                                muted
                                loop
                                className="w-full h-full object-cover opacity-80"
                            />
                        </div>
                    </div>
                </motion.div>

                {/* Right Side - Content */}
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.6, delay: 0.2 }}
                    className="space-y-6 lg:col-span-6"
                >
                    <div className="inline-flex items-center px-4 py-1.5 border border-neutral-250 bg-neutral-50 text-neutral-600 rounded-full text-xs font-semibold uppercase tracking-wider font-display">
                        About Me
                    </div>
                    
                    <h2 className="text-3xl md:text-5xl font-bold font-display tracking-tight text-neutral-900 leading-tight">
                        Transforming Complex Workflows into <span className="text-[#0d5e65]">Seamless Experiences</span>
                    </h2>
                    
                    <p className="text-neutral-600 font-sans leading-relaxed text-base">
                        I am a focused software engineer with experience delivering high-quality web applications. I design responsive interfaces, optimize system integrations, and write maintainable code that directly solves client requirements.
                    </p>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-4 border-t border-neutral-100">
                        {[
                            { title: "Problem Solver", desc: "Logic-driven architecture" },
                            { title: "Creative Thinker", desc: "Pixel-perfect modern UIs" },
                            { title: "Team Player", desc: "Collaborative Git workflows" },
                            { title: "Continuous Learner", desc: "Active tech exploration" }
                        ].map((item, i) => (
                            <div key={i} className="flex items-start gap-3 p-3 rounded-xl border border-neutral-200 bg-neutral-50">
                                <div className="w-5 h-5 rounded-full bg-neutral-950 flex items-center justify-center flex-shrink-0 mt-0.5 text-white shadow-sm">
                                    <Check className="w-3 h-3 stroke-[3] text-white" />
                                </div>
                                <div>
                                    <span className="text-neutral-950 font-semibold font-display text-sm block">{item.title}</span>
                                    <span className="text-neutral-500 text-xs font-sans block mt-0.5">{item.desc}</span>
                                </div>
                            </div>
                        ))}
                    </div>
                </motion.div>
            </div>
        </section>
    );
}
