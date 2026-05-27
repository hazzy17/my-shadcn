import React, { useState } from "react";
import { motion } from "framer-motion";
import axios from "axios";
import { Send, Loader2, Mail, MapPin, Phone } from "lucide-react";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";

export default function Contact() {
    const [formData, setFormData] = useState({
        name: "",
        email: "",
        message: "",
    });
    const [status, setStatus] = useState("");

    const handleChange = (e) => {
        setFormData({
            ...formData,
            [e.target.name]: e.target.value,
        });
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        setStatus("sending");
        try {
            const apiUrl = import.meta.env.VITE_API_URL || "http://localhost:8000";
            await axios.post(`${apiUrl}/send-email`, {
                sender_name: formData.name,
                sender_email: formData.email,
                message: formData.message,
            });
            setStatus("success");
            setFormData({ name: "", email: "", message: "" });
        } catch (error) {
            console.error(error);
            setStatus("error");
        }
    };

    return (
        <section id="contact" className="relative py-24 bg-white/90 backdrop-blur-md overflow-hidden">
            <div className="container mx-auto px-6 relative z-10">
                <div className="grid lg:grid-cols-12 gap-12 items-center">
                    {/* Left Side: Contact Info */}
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.6 }}
                        className="space-y-8 lg:col-span-5"
                    >
                        <div>
                            <h2 className="text-4xl md:text-5xl font-bold font-display tracking-tight text-neutral-900 mb-6">
                                Let's Work <br />
                                <span className="text-[#0d5e65] font-extrabold">Together</span>
                            </h2>
                            <p className="text-neutral-600 font-sans leading-relaxed text-base max-w-sm">
                                Have a project in mind or want to explore collaboration opportunities? Send a message and let's construct something impact-focused.
                            </p>
                        </div>

                        <div className="space-y-6 pt-2">
                            <div className="flex items-center gap-4 group">
                                <div className="w-12 h-12 rounded-2xl bg-neutral-950 flex items-center justify-center text-white transition-transform group-hover:scale-105 shadow-sm flex-shrink-0">
                                    <Mail className="w-5 h-5 text-white" />
                                </div>
                                <div>
                                    <p className="text-xs font-semibold text-neutral-400 uppercase tracking-wider font-display">Email</p>
                                    <a href="mailto:peteronhoke62@gmail.com" className="text-base font-semibold font-sans text-neutral-800 hover:text-[#0d5e65] transition-colors mt-0.5 block">
                                        peteronhoke62@gmail.com
                                    </a>
                                </div>
                            </div>

                            <div className="flex items-center gap-4 group">
                                <div className="w-12 h-12 rounded-2xl bg-neutral-950 flex items-center justify-center text-white transition-transform group-hover:scale-105 shadow-sm flex-shrink-0">
                                    <Phone className="w-5 h-5 text-white" />
                                </div>
                                <div>
                                    <p className="text-xs font-semibold text-neutral-400 uppercase tracking-wider font-display">Phone</p>
                                    <a href="tel:+254757611486" className="text-base font-semibold font-sans text-neutral-800 hover:text-[#ff3b5c] transition-colors mt-0.5 block">
                                        +254 757 611 486
                                    </a>
                                </div>
                            </div>

                            <div className="flex items-center gap-4 group">
                                <div className="w-12 h-12 rounded-2xl bg-neutral-950 flex items-center justify-center text-white transition-transform group-hover:scale-105 shadow-sm flex-shrink-0">
                                    <MapPin className="w-5 h-5 text-white" />
                                </div>
                                <div>
                                    <p className="text-xs font-semibold text-neutral-400 uppercase tracking-wider font-display">Location</p>
                                    <p className="text-base font-semibold font-sans text-neutral-800 mt-0.5">
                                        Nairobi, Kenya
                                    </p>
                                </div>
                            </div>
                        </div>
                    </motion.div>

                    {/* Right Side: Form */}
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.6, delay: 0.2 }}
                        className="lg:col-span-7"
                    >
                        <Card className="border border-neutral-200 bg-neutral-50 shadow-md rounded-2xl overflow-hidden">
                            <div className="h-1.5 bg-[#0d5e65]" />
                            <CardContent className="p-8">
                                <form onSubmit={handleSubmit} className="space-y-5">
                                    <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                                        <div className="space-y-2">
                                            <label htmlFor="name" className="text-xs font-semibold uppercase tracking-wider text-neutral-500 font-display">
                                                Name
                                            </label>
                                            <Input
                                                id="name"
                                                name="name"
                                                value={formData.name}
                                                onChange={handleChange}
                                                required
                                                placeholder="Your Name"
                                                className="bg-white border-neutral-250 focus:border-[#0d5e65] focus:ring-[#0d5e65]/10 text-neutral-900 placeholder-neutral-400 rounded-xl"
                                            />
                                        </div>
                                        <div className="space-y-2">
                                            <label htmlFor="email" className="text-xs font-semibold uppercase tracking-wider text-neutral-500 font-display">
                                                Email Address
                                            </label>
                                            <Input
                                                id="email"
                                                name="email"
                                                type="email"
                                                value={formData.email}
                                                onChange={handleChange}
                                                required
                                                placeholder="your.email@example.com"
                                                className="bg-white border-neutral-250 focus:border-[#0d5e65] focus:ring-[#0d5e65]/10 text-neutral-900 placeholder-neutral-400 rounded-xl"
                                            />
                                        </div>
                                    </div>
                                    <div className="space-y-2">
                                        <label htmlFor="message" className="text-xs font-semibold uppercase tracking-wider text-neutral-500 font-display">
                                            Message
                                        </label>
                                        <Textarea
                                            id="message"
                                            name="message"
                                            value={formData.message}
                                            onChange={handleChange}
                                            required
                                            placeholder="How can I help construct your project?"
                                            rows={5}
                                            className="resize-none bg-white border-neutral-250 focus:border-[#0d5e65] focus:ring-[#0d5e65]/10 text-neutral-900 placeholder-neutral-400 rounded-xl"
                                        />
                                    </div>

                                    <div className="flex justify-start">
                                        <Button
                                            type="submit"
                                            disabled={status === "sending"}
                                            className="w-full md:w-auto px-8 h-12 bg-[#0d5e65] hover:bg-[#114b50] text-white hover:text-white transition-colors font-semibold rounded-xl text-base mt-2 shadow-sm flex items-center justify-center"
                                        >
                                            {status === "sending" ? (
                                                <>
                                                    <Loader2 className="mr-2 h-4 w-4 animate-spin" /> Transmitting Message...
                                                </>
                                            ) : (
                                                <>
                                                    Send Message <Send className="ml-2 h-4 w-4" />
                                                </>
                                            )}
                                        </Button>
                                    </div>

                                    {status === "success" && (
                                        <motion.p
                                            initial={{ opacity: 0, y: 10 }}
                                            animate={{ opacity: 1, y: 0 }}
                                            className="text-center text-sm text-green-700 font-semibold bg-green-50 border border-green-200 p-4 rounded-xl"
                                        >
                                            Message transmitted successfully! I will respond shortly.
                                        </motion.p>
                                    )}
                                    {status === "error" && (
                                        <motion.p
                                            initial={{ opacity: 0, y: 10 }}
                                            animate={{ opacity: 1, y: 0 }}
                                            className="text-center text-sm text-red-700 font-semibold bg-red-50 border border-red-200 p-4 rounded-xl"
                                        >
                                            Transmission failed. Please try again.
                                        </motion.p>
                                    )}
                                </form>
                            </CardContent>
                        </Card>
                    </motion.div>
                </div>
            </div>
        </section>
    );
}
