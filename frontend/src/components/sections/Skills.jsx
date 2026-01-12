import React from "react";
import { motion } from "framer-motion";
import { Code, Layout, Database, Smartphone, Globe, Cloud, GitBranch, Terminal } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";

const skills = [
    { name: "Frontend Dev", icon: Layout, description: "React, Vite, Tailwind CSS" },
    { name: "Backend Dev", icon: Database, description: "Spring Boot, Fast API, PostgreSQL" },
    { name: "Mobile App", icon: Smartphone, description: "React Native, Expo" },
    { name: "System Design", icon: Globe, description: "Flowcharting, Architecture" },
    { name: "Cloud Services", icon: Cloud, description: "AWS, Vercel, Firebase" },
    { name: "Version Control", icon: GitBranch, description: "Git, GitHub, GitLab" },
    { name: "Clean Code", icon: Code, description: "TypeScript, ESLint, Prettier" },
    { name: "CLI Tools", icon: Terminal, description: "Bash, Zsh, Powershell" },
];

export default function Skills() {
    return (
        <section id="skills" className="py-24 bg-white dark:bg-black">
            <div className="container mx-auto px-6">
                <div className="text-center mb-16">
                    <motion.h2
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.5 }}
                        viewport={{ once: true }}
                        className="text-3xl md:text-4xl font-bold mb-4 bg-clip-text text-transparent bg-teal-900 dark:from-teal-400"
                    >
                        My Expertise
                    </motion.h2>
                    <motion.p
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.5, delay: 0.1 }}
                        viewport={{ once: true }}
                        className="text-neutral-600 dark:text-neutral-400 max-w-xl mx-auto"
                    >
                        A curated set of technologies and tools I use to build high-quality digital products.
                    </motion.p>
                </div>

                <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
                    {skills.map((skill, index) => (
                        <motion.div
                            key={index}
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            transition={{ duration: 0.4, delay: index * 0.1 }}
                            viewport={{ once: true }}
                        >
                            <Card className="h-full border-neutral-200 dark:border-neutral-800 bg-neutral-50 dark:bg-neutral-900/50 hover:border-teal-500/50 transition-colors group">
                                <CardContent className="p-6 flex flex-col items-center text-center gap-4">
                                    <div className="p-3 rounded-full bg-white dark:bg-neutral-800 shadow-sm group-hover:scale-110 transition-transform">
                                        <skill.icon className="w-6 h-6 text-teal-600 dark:text-teal-400" />
                                    </div>
                                    <div>
                                        <h3 className="font-semibold mb-1 dark:text-white">{skill.name}</h3>
                                        <p className="text-xs text-neutral-500 dark:text-neutral-500">{skill.description}</p>
                                    </div>
                                </CardContent>
                            </Card>
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    );
}
