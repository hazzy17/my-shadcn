// ContactCard.jsx (Original Code Restored - Outer Wrapper Removed)
import { useState } from "react"
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card"
import axios from "axios"

export function ContactCard() {
    const [formData, setFormData] = useState({
        name: "",
        email: "",
        message: ""
    })
    const [status, setStatus] = useState("")

    const handleChange = (e) => {
        setFormData({
            ...formData,
            [e.target.name]: e.target.value
        })
    }

    const handleSubmit = async (e) => {
        e.preventDefault()
        setStatus("sending")
        try {
            await axios.post("http://localhost:8000/send-email", {
                sender_name: formData.name,
                sender_email: formData.email,
                message: formData.message
            })
            setStatus("success")
            setFormData({ name: "", email: "", message: "" })
        } catch (error) {
            console.error(error)
            setStatus("error")
        }
    }

    // *** The original outer div (with flex bg-white/dark:bg-black p-4) has been removed. ***
    return (
        <Card className="w-full h-full border border-neutral-200 dark:border-neutral-800 rounded-2xl bg-white/70
        dark:bg-neutral-900/60 backdrop-blur-xl shadow-lg">

            <CardHeader className="space-y-1">
                <CardTitle className="text-3xl font-bold text-teal-900 dark:text-teal-300">
                    Contact Me
                </CardTitle>

                <CardDescription className="text-neutral-600 dark:text-neutral-400">
                    Bring your challenge — I’ll build the solution.
                </CardDescription>
            </CardHeader>

            <CardContent>
                <form onSubmit={handleSubmit} className="space-y-4">

                    {/* NAME */}
                    <div className="space-y-2">
                        <label htmlFor="name" className="text-sm font-medium dark:text-neutral-200">Name</label>
                        <input
                            id="name"
                            name="name"
                            value={formData.name}
                            onChange={handleChange}
                            required
                            className="h-11 w-full rounded-lg border border-neutral-300 dark:border-neutral-700
                                       bg-white dark:bg-neutral-800 px-3 py-2 text-sm
                                       focus:ring-2 focus:ring-teal-500 focus:outline-none"
                            placeholder="i.e. Peter"
                        />
                    </div>

                    {/* EMAIL */}
                    <div className="space-y-2">
                        <label htmlFor="email" className="text-sm font-medium dark:text-neutral-200">Email</label>
                        <input
                            id="email"
                            name="email"
                            type="email"
                            value={formData.email}
                            onChange={handleChange}
                            required
                            className="h-11 w-full rounded-lg border border-neutral-300 dark:border-neutral-700
                                       bg-white dark:bg-neutral-800 px-3 py-2 text-sm
                                       focus:ring-2 focus:ring-teal-500 focus:outline-none"
                            placeholder="you@example.com"
                        />
                    </div>

                    {/* MESSAGE */}
                    <div className="space-y-2">
                        <label htmlFor="message" className="text-sm font-medium dark:text-neutral-200">Message</label>
                        <textarea
                            id="message"
                            name="message"
                            value={formData.message}
                            onChange={handleChange}
                            required
                            className="min-h-[90px] w-full rounded-lg border border-neutral-300 dark:border-neutral-700
                                       bg-white dark:bg-neutral-800 px-3 py-2 text-sm
                                       focus:ring-2 focus:ring-teal-500 focus:outline-none resize-none"
                            placeholder="How can I help you?"
                        />
                    </div>

                    {/* BUTTON */}
                    <button
                        type="submit"
                        disabled={status === "sending"}
                        className="h-11 w-full rounded-lg bg-teal-600 text-white font-semibold
                                   hover:bg-teal-700 transition disabled:opacity-50"
                    >
                        {status === "sending" ? "Sending..." : "Send Message"}
                    </button>

                    {/* STATUS MESSAGES */}
                    {status === "success" && (
                        <p className="text-center text-sm text-teal-600 dark:text-teal-300">
                            Message sent successfully!
                        </p>
                    )}

                    {status === "error" && (
                        <p className="text-center text-sm text-red-600 dark:text-red-400">
                            Failed to send message. Please try again.
                        </p>
                    )}

                </form>
            </CardContent>

        </Card>
    )
}