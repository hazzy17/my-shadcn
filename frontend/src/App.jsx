import React from "react";
import Header from "./components/sections/Header";
import Hero from "./components/sections/Hero";
import Skills from "./components/sections/Skills";
import Projects from "./components/sections/Projects";
import About from "./components/sections/About";
import Contact from "./components/sections/Contact";
import Footer from "./components/sections/Footer";

function App() {
    return (
        <main className="min-h-screen bg-[url('/page-bg.jpeg')] bg-cover bg-fixed bg-center font-sans antialiased text-neutral-900 overflow-x-hidden">
            <Header />
            <Hero />
            <Skills />
            <Projects />
            <About />
            <Contact />
            <Footer />
        </main>
    );
}

export default App;
