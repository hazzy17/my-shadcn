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
        <section id="contact" className="py-24 bg-neutral-100 dark:bg-neutral-900">
            <div className="container mx-auto px-6">
                <div className="grid lg:grid-cols-2 gap-12">
                    {/* Left Side: Contact Info */}
                    <motion.div
                        initial={{ opacity: 0, x: -30 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                        className="space-y-8"
                    >
                        <div>
                            <h2 className="text-3xl md:text-5xl font-bold mb-6 dark:text-white">Let's Work Together</h2>
                            <p className="text-lg text-neutral-600 dark:text-neutral-400 max-w-md">
                                Have a project in mind or just want to say hi? I'm always open to discussing new opportunities and ideas.
                            </p>
                        </div>

                        <div className="space-y-6">
                            <Card className="border-none shadow-none bg-transparent">
                                <CardContent className="p-0 flex items-center gap-4">
                                    <div className="w-12 h-12 rounded-full bg-teal-100 dark:bg-teal-900/30 flex items-center justify-center text-teal-600 dark:text-teal-400">
                                        <Mail className="w-6 h-6" />
                                    </div>
                                    <div>
                                        <p className="text-sm font-medium text-neutral-500 dark:text-neutral-500">Email</p>
                                        <a href="mailto:hello@example.com" className="text-lg font-semibold dark:text-white hover:text-teal-600 transition">peteronhoke62@gmail.com</a>
                                    </div>
                                </CardContent>
                            </Card>
                            <Card className="border-none shadow-none bg-transparent">
                                <CardContent className="p-0 flex items-center gap-4">
                                    <div className="w-12 h-12 rounded-full bg-teal-100 dark:bg-teal-900/30 flex items-center justify-center text-teal-600 dark:text-teal-400">
                                        <Phone className="w-6 h-6" />
                                    </div>
                                    <div>
                                        <p className="text-sm font-medium text-neutral-500 dark:text-neutral-500">Phone</p>
                                        <a href="tel:+254757611486" className="text-lg font-semibold dark:text-white hover:text-teal-600 transition">+254 757 611 486</a>
                                    </div>
                                </CardContent>
                            </Card>
                            <Card className="border-none shadow-none bg-transparent">
                                <CardContent className="p-0 flex items-center gap-4">
                                    <div className="w-12 h-12 rounded-full bg-teal-100 dark:bg-teal-900/30 flex items-center justify-center text-teal-600 dark:text-teal-400">
                                        <MapPin className="w-6 h-6" />
                                    </div>
                                    <div>
                                        <p className="text-sm font-medium text-neutral-500 dark:text-neutral-500">Location</p>
                                        <p className="text-lg font-semibold dark:text-white">Nairobi, Kenya</p>
                                    </div>
                                </CardContent>
                            </Card>
                        </div>
                    </motion.div>

                    {/* Right Side: Form */}
                    <motion.div
                        initial={{ opacity: 0, x: 30 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                    >
                        <Card className="border-neutral-200 dark:border-neutral-800 bg-white dark:bg-black shadow-xl">
                            <CardContent className="p-8">
                                <form onSubmit={handleSubmit} className="space-y-6">
                                    <div className="space-y-2">
                                        <label htmlFor="name" className="text-sm font-medium dark:text-neutral-200">
                                            Name
                                        </label>
                                        <Input
                                            id="name"
                                            name="name"
                                            value={formData.name}
                                            onChange={handleChange}
                                            required
                                            placeholder="Your Name"
                                            className="bg-neutral-50 dark:bg-neutral-900"
                                        />
                                    </div>
                                    <div className="space-y-2">
                                        <label htmlFor="email" className="text-sm font-medium dark:text-neutral-200">
                                            Email
                                        </label>
                                        <Input
                                            id="email"
                                            name="email"
                                            type="email"
                                            value={formData.email}
                                            onChange={handleChange}
                                            required
                                            placeholder="your.email@example.com"
                                            className="bg-neutral-50 dark:bg-neutral-900"
                                        />
                                    </div>
                                    <div className="space-y-2">
                                        <label htmlFor="message" className="text-sm font-medium dark:text-neutral-200">
                                            Message
                                        </label>
                                        <Textarea
                                            id="message"
                                            name="message"
                                            value={formData.message}
                                            onChange={handleChange}
                                            required
                                            placeholder="How can I help you?"
                                            rows={5}
                                            className="resize-none bg-neutral-50 dark:bg-neutral-900"
                                        />
                                    </div>

                                    <Button
                                        type="submit"
                                        disabled={status === "sending"}
                                        className="w-full h-12 bg-teal-600 hover:bg-teal-700 text-white text-base"
                                    >
                                        {status === "sending" ? (
                                            <>
                                                <Loader2 className="mr-2 h-4 w-4 animate-spin" /> Sending...
                                            </>
                                        ) : (
                                            <>
                                                Send Message <Send className="ml-2 h-4 w-4" />
                                            </>
                                        )}
                                    </Button>

                                    {status === "success" && (
                                        <motion.p
                                            initial={{ opacity: 0, y: 10 }}
                                            animate={{ opacity: 1, y: 0 }}
                                            className="text-center text-sm text-green-600 dark:text-green-400 font-medium bg-green-50 dark:bg-green-900/20 p-3 rounded-lg"
                                        >
                                            Message sent successfully! I'll get back to you soon.
                                        </motion.p>
                                    )}
                                    {status === "error" && (
                                        <motion.p
                                            initial={{ opacity: 0, y: 10 }}
                                            animate={{ opacity: 1, y: 0 }}
                                            className="text-center text-sm text-red-600 dark:text-red-400 font-medium bg-red-50 dark:bg-red-900/20 p-3 rounded-lg"
                                        >
                                            Failed to send message. Please try again later.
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
