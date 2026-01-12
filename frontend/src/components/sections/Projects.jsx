import React from "react";
import { motion } from "framer-motion";
import { ExternalLink, Github } from "lucide-react";
import { Card, CardContent, CardFooter, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Button } from "@/components/ui/button";

const projects = [
    {
        title: "Call Center System",
        description: "A comprehensive solution for managing high-volume customer interactions with automated routing.",
        tags: ["Spring Boot", "React", "PostgreSQL"],
        link: "#",
        github: "#",
    },
    {
        title: "E-Commerce Platform",
        description: "Full-featured online store with payment integration, inventory management, and admin dashboard.",
        tags: ["React", "Fast API", "Tailwind"],
        link: "#",
        github: "#",
    },
    {
        title: "Business Portfolio",
        description: "Professional business website with payment system integration for client services.",
        tags: ["React", "Vite", "Tailwind"],
        link: "#",
        github: "#",
    },
    {
        title: "AI Image Generator",
        description: "Web application that uses OpenAI's DALL-E API to generate images from text prompts.",
        tags: ["React", "Python", "OpenAI API"],
        link: "#",
        github: "#",
    },
];

export default function Projects() {
    return (
        <section id="projects" className="py-24 bg-neutral-50 dark:bg-neutral-950">
            <div className="container mx-auto px-6">
                <div className="flex flex-col md:flex-row justify-between items-end mb-12 gap-4">
                    <div>
                        <motion.h2
                            initial={{ opacity: 0, x: -20 }}
                            whileInView={{ opacity: 1, x: 0 }}
                            viewport={{ once: true }}
                            className="text-3xl md:text-4xl font-bold text-teal-900 dark:text-white"
                        >
                            Featured Projects
                        </motion.h2>
                        <motion.p
                            initial={{ opacity: 0, x: -20 }}
                            whileInView={{ opacity: 1, x: 0 }}
                            transition={{ delay: 0.1 }}
                            viewport={{ once: true }}
                            className="text-teal-900 dark:text-white max-w-lg"
                        >
                            Check out some of the projects I've worked on recently.
                        </motion.p>
                    </div>
                    <motion.div
                        initial={{ opacity: 0, x: 20 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                    >
                        <Button variant="outline" className="hidden md:flex">View Github</Button>
                    </motion.div>
                </div>

                <div className="grid md:grid-cols-2 gap-8">
                    {projects.map((project, index) => (
                        <motion.div
                            key={index}
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            transition={{ delay: index * 0.1 }}
                            viewport={{ once: true }}
                        >
                            <Card className="h-full flex flex-col overflow-hidden group border-neutral-200 dark:border-neutral-800 bg-white dark:bg-black transition-all hover:shadow-xl dark:hover:border-neutral-700">
                                <div className="h-48 bg-neutral-200 dark:bg-neutral-800 relative overflow-hidden">
                                    {/* Placeholder for Project Image */}
                                    <div className="absolute inset-0 flex items-center justify-center text-neutral-400 dark:text-neutral-600 font-medium">
                                        Project Screenshot
                                    </div>
                                </div>
                                <CardHeader>
                                    <CardTitle className="flex justify-between items-start dark:text-white">
                                        {project.title}
                                    </CardTitle>
                                    <CardDescription className="mt-2 line-clamp-2">
                                        {project.description}
                                    </CardDescription>
                                </CardHeader>
                                <CardContent className="flex-grow">
                                    <div className="flex flex-wrap gap-2">
                                        {project.tags.map((tag) => (
                                            <span key={tag} className="px-2 py-1 bg-neutral-100 dark:bg-neutral-900 text-neutral-600 dark:text-neutral-400 text-xs rounded-md">
                                                {tag}
                                            </span>
                                        ))}
                                    </div>
                                </CardContent>
                                <CardFooter className="flex gap-4 pt-0">
                                    <Button variant="default" size="sm" className="w-full bg-teal-800 dark:bg-white text-white dark:text-black hover:bg-teal-600 dark:hover:bg-teal-600">
                                        <ExternalLink className="w-4 h-4 mr-2" /> Live Demo
                                    </Button>
                                    <Button variant="ghost" size="sm" className="w-full">
                                        <Github className="w-4 h-4 mr-2" /> Source
                                    </Button>
                                </CardFooter>
                            </Card>
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    );
}
