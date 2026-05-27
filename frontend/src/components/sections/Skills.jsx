import React from "react";
import { motion } from "framer-motion";
import { Code, Layout, Database, Smartphone, Globe, GitBranch, CreditCard, MessageSquare, Share2 } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";

const skills = [
    { name: "Payment Integrations", icon: CreditCard, description: "Stripe, M-Pesa, and transaction flows", theme: "teal" },
    { name: "Meta API (WhatsApp)", icon: MessageSquare, description: "WhatsApp Business API & messaging integrations", theme: "red" },
    { name: "Custom Client APIs", icon: Share2, description: "Seamless integration of client-specified APIs", theme: "teal" },
    { name: "Frontend Dev", icon: Layout, description: "React, Vite, Tailwind CSS", theme: "red" },
    { name: "Backend Dev", icon: Database, description: "Spring Boot, Fast API, PostgreSQL", theme: "teal" },
    { name: "Mobile App", icon: Smartphone, description: "React Native, Expo", theme: "red" },
    { name: "System Design", icon: Globe, description: "Software architecture & database schemas", theme: "teal" },
    { name: "Version Control", icon: GitBranch, description: "Git, GitHub, collaboration", theme: "red" },
];

export default function Skills() {
    return (
        <section id="skills" className="relative py-24 bg-white/90 backdrop-blur-md overflow-hidden">
            <div className="container mx-auto px-6 relative z-10">
                <div className="text-center mb-16">
                    <motion.h2
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.5 }}
                        viewport={{ once: true }}
                        className="text-3xl md:text-5xl font-bold mb-4 font-display tracking-tight text-neutral-900"
                    >
                        Areas of <span className="text-[#0d5e65]">Expertise</span>
                    </motion.h2>
                    <motion.p
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.5, delay: 0.1 }}
                        viewport={{ once: true }}
                        className="text-neutral-600 max-w-xl mx-auto font-sans"
                    >
                        A handpicked selection of tools, frameworks, and integration services that I leverage to build robust digital solutions.
                    </motion.p>
                </div>

                <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-3 sm:gap-6">
                    {skills.map((skill, index) => (
                        <motion.div
                            key={index}
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            transition={{ duration: 0.4, delay: index * 0.05 }}
                            viewport={{ once: true }}
                        >
                            <Card className="h-full border-neutral-200 bg-neutral-50 transition-all duration-300 group hover:-translate-y-1 hover:border-[#0d5e65] hover:shadow-md">
                                <CardContent className="p-3.5 sm:p-5 flex flex-col items-center text-center gap-3 sm:gap-4">
                                    <div className="p-3 sm:p-4 rounded-xl sm:rounded-2xl transition-all duration-300 group-hover:scale-110 bg-neutral-950 text-white border border-transparent shadow-sm">
                                        <skill.icon className="w-5 h-5 sm:w-6 sm:h-6 text-white" />
                                    </div>
                                    <div className="space-y-1">
                                        <h3 className="font-semibold text-sm sm:text-base md:text-lg text-neutral-950 font-display">{skill.name}</h3>
                                        <p className="text-[11px] sm:text-xs md:text-sm text-neutral-500 font-sans leading-snug sm:leading-relaxed">{skill.description}</p>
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
