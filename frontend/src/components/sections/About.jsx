import React from "react";
import { motion } from "framer-motion";
import { CheckCircle2, Play } from "lucide-react";
import aboutvideo from "../img/about-video.mp4";

export default function About() {
    return (
        <section id="about" className="py-24 bg-white dark:bg-black overflow-hidden">
            <div className="container mx-auto px-6 grid lg:grid-cols-2 gap-16 items-center">

                {/* Left Side - Video Placeholder */}
                <motion.div
                    initial={{ opacity: 0, x: -50 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.6 }}
                    className="relative"
                >
                    <div className="aspect-video bg-neutral-900 rounded-2xl overflow-hidden relative shadow-2xl group cursor-pointer">
                        {/* Decoration */}
                        <div className="absolute inset-0 bg-gradient-to-tr from-teal-900/40 to-transparent mix-blend-overlay" />

                        <div className="absolute inset-0 flex items-center justify-center">
                            <div className="w-16 h-16 bg-white/20 backdrop-blur-sm rounded-full flex items-center justify-center group-hover:bg-white/30 transition-all border border-white/20">
                                <Play className="w-6 h-6 text-white ml-1 fill-white" />
                            </div>
                        </div>

                        <video
                            src={aboutvideo}
                            autoPlay
                            muted
                            loop
                            className="w-full h-full object-cover opacity-60 transition-transform duration-700 group-hover:scale-105"
                        />
                    </div>

                    {/* Decoration Circles */}
                    <div className="absolute -bottom-8 -left-8 w-24 h-24 bg-teal-500/10 rounded-full blur-2xl" />
                </motion.div>

                {/* Right Side - Content */}
                <motion.div
                    initial={{ opacity: 0, x: 50 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.6, delay: 0.2 }}
                >
                    <div className="inline-block px-3 py-1 mb-6 bg-teal-100 dark:bg-teal-900/30 text-teal-600 dark:text-teal-400 rounded-full text-sm font-medium">
                        About Me
                    </div>
                    <h2 className="text-3xl md:text-4xl font-bold mb-6 dark:text-white">
                        Passionate about creating purposeful digital experiences.
                    </h2>
                    <p className="text-neutral-600 dark:text-neutral-400 mb-8 leading-relaxed">
                        I am a software engineer with a strong focus on frontend development and user experience.
                        With over 1 year of experience, I have successfully delivered robust solutions for clients ranging
                        from startups to personal business.
                    </p>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                        {["Problem Solver", "Creative Thinker", "Team Player", "Continuous Learner"].map((item, i) => (
                            <div key={i} className="flex items-center gap-2">
                                <CheckCircle2 className="w-5 h-5 text-teal-500" />
                                <span className="text-neutral-800 dark:text-neutral-200 font-medium">{item}</span>
                            </div>
                        ))}
                    </div>
                </motion.div>
            </div>
        </section>
    );
}
