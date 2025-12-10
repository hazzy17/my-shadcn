"use client"

import { useState } from "react"

export default function Hero() {
    const [activeTab, setActiveTab] = useState("About Me")

    // Links to GitHub repos
    const techLinks = {
        React: "https://github.com/yourusername/react-project",
        Tailwind: "https://github.com/yourusername/tailwind-project",
        Python: "https://github.com/yourusername/python-project",
        Flask: "https://github.com/yourusername/flask-project",
        JavaScript: "https://github.com/yourusername/javascript-project",
    }

    // Color mapping for each tech tag
    const techColors = {
        React: "bg-blue-600 hover:bg-blue-700",
        Tailwind: "bg-cyan-700 hover:bg-cyan-800",
        Python: "bg-green-700 hover:bg-green-800",
        Flask: "bg-orange-700 hover:bg-orange-800",
        JavaScript: "bg-yellow-600 hover:bg-yellow-700",
    }

    return (
        <section className="bg-slate-50 dark:bg-slate-950 py-20 px-4 sm:px-6 lg:px-8 transition-colors duration-500">
            <div className="max-w-7xl mx-auto">
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">

                    {/* Left Content */}
                    <div className="space-y-6">
                        <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold leading-tight">
                            <span className="text-teal-700 dark:text-teal-500">hi, i'm group neo</span>
                            <br />
                            <span className="text-slate-800 dark:text-white">i build</span>
                            <br />
                            <span className="text-slate-800 dark:text-white">modern web experiences</span>
                        </h1>

                        <p className="text-slate-600 dark:text-slate-300 text-lg leading-relaxed max-w-md">
                            I'm a full-stack developer passionate about creating clean, interactive, and scalable web applications. I specialize in React, Tailwind CSS, Python, and Flask for backend development.
                        </p>

                        <div className="flex gap-4 flex-wrap">
                            <a
                                href="#projects"
                                className="inline-flex items-center gap-2 bg-teal-800 hover:bg-teal-900 text-white px-6 py-3 rounded-lg font-semibold transition"
                            >
                                See My Work
                                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                                </svg>
                            </a>

                            <a
                                href="tel:0757611486"
                                className="inline-flex items-center gap-2 bg-teal-700 hover:bg-teal-800 text-white px-6 py-3 rounded-lg font-medium transition"
                            >
                                Call Me
                            </a>
                        </div>
                    </div>

                    {/* Right Content */}
                    <div className="relative flex flex-col items-center gap-6">
                        {/* Profile Picture */}
                        <div className="relative w-64 h-64 rounded-full overflow-hidden shadow-2xl border-4 border-teal-700 dark:border-teal-500">
                            <img
                                src="/profile.jpg" // replace with your image
                                alt="Group Neo"
                                className="object-cover w-full h-full"
                            />
                        </div>

                        {/* Tech Tags */}
                        <div className="flex flex-wrap justify-center gap-3 mt-4">
                            {Object.keys(techLinks).map((tech) => (
                                <a
                                    key={tech}
                                    href={techLinks[tech]}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className={`${techColors[tech]} text-white px-4 py-1 rounded-full text-sm font-medium transition`}
                                >
                                    {tech}
                                </a>
                            ))}
                        </div>

                        {/* Tabs */}
                        <div className="mt-6 w-full max-w-sm">
                            <div className="flex gap-2 mb-4 justify-center">
                                {["About Me", "Projects", "Contact"].map((tab) => (
                                    <button
                                        key={tab}
                                        onClick={() => setActiveTab(tab)}
                                        className={`px-4 py-2 rounded-lg font-medium transition ${
                                            activeTab === tab
                                                ? "bg-teal-800 text-white"
                                                : "text-slate-400 hover:text-white dark:hover:text-teal-400"
                                        }`}
                                    >
                                        {tab}
                                    </button>
                                ))}
                            </div>
                            <p className="text-slate-500 dark:text-slate-400 text-center text-sm">
                                Explore my portfolio and discover my projects, skills, and achievements.
                            </p>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    )
}
