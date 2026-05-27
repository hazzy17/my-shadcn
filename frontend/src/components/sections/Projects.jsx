import React from "react";
import { motion } from "framer-motion";
import { ExternalLink, Github } from "lucide-react";
import { Card, CardContent, CardFooter, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Button } from "@/components/ui/button";

const projects = [
    {
        title: "Call Center System",
        description: "An enterprise solution for orchestrating and managing high-volume customer interactions with real-time routing logic and performance analytics.",
        tags: ["Spring Boot", "React", "PostgreSQL"],
        link: "#",
        github: "#",
        accent: "teal"
    },
    {
        title: "E-Commerce Platform",
        description: "Full-featured online store operations dashboard with automated Stripe payments, real-time inventory tracking, and sales analytics.",
        tags: ["React", "Fast API", "Tailwind"],
        link: "#",
        github: "#",
        accent: "red"
    },
    {
        title: "Noor Al-Iman Cleaners",
        description: "Professional dry cleaning and laundry services in Nakuru. A family-owned business providing top-tier fabric care, home cleaning, and office cleaning with exceptional attention to detail.",
        tags: ["React", "Tailwind CSS", "Vite"],
        link: "https://noor-al-iman-cleaners.vercel.app/#",
        github: "https://github.com/hazzy-19/iman.git",
        image: "/noor-cleaners.png",
        accent: "teal"
    },
    {
        title: "AI Image Generator",
        description: "Generative AI playground that leverages DALL-E and Stable Diffusion APIs to build custom visual content directly from prompt inputs.",
        tags: ["React", "Python", "OpenAI API"],
        link: "#",
        github: "#",
        accent: "red"
    },
];

export default function Projects() {
    return (
        <section id="projects" className="relative py-24 bg-neutral-50/90 backdrop-blur-md overflow-hidden">
            <div className="container mx-auto px-6 relative z-10">
                <div className="flex flex-col md:flex-row justify-between items-end mb-16 gap-6">
                    <div>
                        <motion.h2
                            initial={{ opacity: 0, x: -20 }}
                            whileInView={{ opacity: 1, x: 0 }}
                            viewport={{ once: true }}
                            transition={{ duration: 0.5 }}
                            className="text-3xl md:text-5xl font-bold font-display tracking-tight text-neutral-900"
                        >
                            Featured <span className="text-[#0d5e65]">Projects</span>
                        </motion.h2>
                        <motion.p
                            initial={{ opacity: 0, x: -20 }}
                            whileInView={{ opacity: 1, x: 0 }}
                            transition={{ delay: 0.1, duration: 0.5 }}
                            viewport={{ once: true }}
                            className="text-neutral-600 max-w-lg mt-3 font-sans"
                        >
                            A showcase of technical platforms and client projects built with focus on clean architecture and performance.
                        </motion.p>
                    </div>
                    <motion.div
                        initial={{ opacity: 0, x: 20 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.5 }}
                    >
                        <a href="https://github.com/hazzy-19" target="_blank" rel="noopener noreferrer">
                            <Button className="bg-neutral-950 hover:bg-neutral-800 text-white hover:text-white transition-colors rounded-full font-semibold border border-transparent shadow-sm">
                                View GitHub <Github className="w-4 h-4 ml-2 text-white" />
                            </Button>
                        </a>
                    </motion.div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                    {projects.map((project, index) => (
                        <motion.div
                            key={index}
                            initial={{ opacity: 0, y: 30 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            transition={{ duration: 0.6, delay: index * 0.1 }}
                            viewport={{ once: true }}
                        >
                            <Card className="h-full flex flex-col overflow-hidden group border-neutral-200 bg-white transition-all duration-300 hover:-translate-y-1.5 hover:shadow-md hover:border-[#0d5e65]">
                                <div className="h-44 relative overflow-hidden border-b border-neutral-100 flex items-center justify-center bg-neutral-100/60">
                                    {project.image ? (
                                        <img 
                                            src={project.image} 
                                            alt={project.title} 
                                            className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500 ease-out" 
                                        />
                                    ) : (
                                        <div className="text-neutral-400 font-sans text-sm font-medium tracking-wide">
                                            Project Screenshot Placeholder
                                        </div>
                                    )}
                                </div>
                                <CardHeader className="p-6 pb-4">
                                    <CardTitle className="text-xl font-bold font-display text-neutral-900 group-hover:text-[#0d5e65] transition-colors duration-300">
                                        {project.title}
                                    </CardTitle>
                                    <CardDescription className="text-sm text-neutral-600 mt-2 font-sans line-clamp-2 leading-relaxed">
                                        {project.description}
                                    </CardDescription>
                                </CardHeader>
                                <CardContent className="px-6 py-2 flex-grow">
                                    <div className="flex flex-wrap gap-2">
                                        {project.tags.map((tag) => (
                                            <span 
                                                key={tag} 
                                                className={`px-2.5 py-1 text-xs font-semibold rounded-md border ${
                                                    project.accent === "teal"
                                                        ? "bg-teal-50 text-[#0d5e65] border-teal-100"
                                                        : "bg-red-50 text-[#ff3b5c] border-red-100"
                                                }`}
                                            >
                                                {tag}
                                            </span>
                                        ))}
                                    </div>
                                </CardContent>
                                <CardFooter className="p-6 pt-4 flex gap-4">
                                    <a href={project.link} target="_blank" rel="noopener noreferrer" className="w-full">
                                        <Button 
                                            variant="default" 
                                            size="sm" 
                                            className="w-full bg-[#0d5e65] hover:bg-[#114b50] text-white hover:text-white font-semibold rounded-lg shadow-sm transition-colors"
                                        >
                                            <ExternalLink className="w-4 h-4 mr-2" /> Live Demo
                                        </Button>
                                    </a>
                                    <a href={project.github} target="_blank" rel="noopener noreferrer" className="w-full">
                                        <Button 
                                            size="sm" 
                                            className="w-full bg-neutral-950 hover:bg-neutral-800 text-white hover:text-white rounded-lg transition-colors font-semibold border border-transparent shadow-sm"
                                        >
                                            <Github className="w-4 h-4 mr-2 text-white" /> Source Code
                                        </Button>
                                    </a>
                                </CardFooter>
                            </Card>
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    );
}
