import React from 'react';
import { motion } from 'framer-motion';
import {
    ArrowRight,
    BrainCircuit,
    ShieldCheck,
    Zap,
    BarChart3,
    Lock,
    MessageSquare,
    Github,
    ChevronRight
} from 'lucide-react';
import { Link } from 'react-router-dom';

const Landing = () => {
    const features = [
        {
            icon: <MessageSquare className="text-primary-ext" />,
            title: "AI Student Support",
            desc: "Get instant answers to your academic queries with our advanced language model."
        },
        {
            icon: <BrainCircuit className="text-secondary-ext" />,
            title: "Explainable AI (XAI)",
            desc: "Understand the logic behind every answer. No more black-box AI responses."
        },
        {
            icon: <Zap className="text-accent-ext" />,
            title: "Confidence Scoring",
            desc: "Live confidence levels for every response, ensuring you know when to double-check."
        },
        {
            icon: <BarChart3 className="text-blue-400" />,
            title: "Admin Analytics",
            desc: "Comprehensive insights into student queries and AI performance."
        },
        {
            icon: <Lock className="text-green-400" />,
            title: "Secure Auth",
            desc: "Enterprise-grade JWT authentication to keep student data private."
        },
        {
            icon: <ShieldCheck className="text-orange-400" />,
            title: "GDPR Compliant",
            desc: "Built with privacy and transparency at its core."
        }
    ];

    return (
        <div className="min-h-screen bg-hero-pattern">
            {/* Navigation */}
            <nav className="fixed top-0 w-full z-50 glass border-b border-white/5 px-6 py-4 flex justify-between items-center">
                <div className="flex items-center gap-2">
                    <BrainCircuit className="text-primary-ext" size={28} />
                    <span className="font-bold text-xl tracking-tight">XAI Support</span>
                </div>
                <div className="flex items-center gap-6">
                    <Link to="/login" className="text-gray-400 hover:text-white transition-colors">Login</Link>
                    <Link to="/login" className="px-5 py-2 bg-primary-ext hover:bg-primary-ext/90 rounded-full font-medium transition-all transform hover:scale-105">
                        Get Started
                    </Link>
                </div>
            </nav>

            {/* Hero Section */}
            <section className="pt-32 pb-20 px-6 max-w-7xl mx-auto flex flex-col items-center text-center">
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.8 }}
                    className="space-y-6"
                >
                    <span className="px-4 py-1.5 rounded-full border border-primary-ext/30 bg-primary-ext/10 text-primary-ext text-sm font-medium">
                        Project Explainable AI v1.0
                    </span>
                    <h1 className="text-5xl md:text-7xl font-bold tracking-tight">
                        Transparent AI Support for <br />
                        <span className="gradient-text">Every Student</span>
                    </h1>
                    <p className="text-gray-400 text-lg md:text-xl max-w-2xl mx-auto leading-relaxed">
                        Revolutionizing academic support with an Intelligent Chatbot that doesn't just answer—it explains its reasoning.
                    </p>
                    <div className="flex flex-col sm:flex-row gap-4 justify-center pt-8">
                        <Link to="/login" className="px-8 py-4 bg-primary-ext hover:bg-primary-ext/90 rounded-xl font-bold text-lg flex items-center gap-2 transition-all transform hover:scale-105 shadow-lg shadow-primary-ext/20">
                            Get Started <ArrowRight size={20} />
                        </Link>
                        <button className="px-8 py-4 glass hover:bg-white/10 rounded-xl font-bold text-lg flex items-center gap-2 transition-all">
                            View Demo
                        </button>
                    </div>
                </motion.div>

                {/* Mockup Animation */}
                <motion.div
                    initial={{ opacity: 0, scale: 0.9 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ delay: 0.2, duration: 1 }}
                    className="mt-20 w-full max-w-5xl glass-morphism rounded-2xl p-4 relative"
                >
                    <div className="absolute -top-10 -left-10 w-40 h-40 bg-primary-ext/20 blur-[100px]" />
                    <div className="absolute -bottom-10 -right-10 w-40 h-40 bg-secondary-ext/20 blur-[100px]" />
                    <div className="bg-[#0a0a0a] rounded-xl overflow-hidden aspect-video border border-white/10 flex items-center justify-center text-gray-500">
                        <div className="flex flex-col items-center gap-4">
                            <BrainCircuit size={64} className="animate-pulse text-white/20" />
                            <p className="font-mono text-sm opacity-50">Interactive Chat Interface Preview</p>
                        </div>
                    </div>
                </motion.div>
            </section>

            {/* Features Section */}
            <section className="py-24 px-6 max-w-7xl mx-auto">
                <div className="text-center mb-16 space-y-4">
                    <h2 className="text-4xl font-bold">Comprehensive AI Intelligence</h2>
                    <p className="text-gray-400 max-w-xl mx-auto">Built from the ground up to provide more than just automated responses.</p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                    {features.map((f, i) => (
                        <motion.div
                            key={i}
                            whileHover={{ y: -10 }}
                            className="p-8 glass rounded-2xl hover:border-white/10 transition-colors cursor-pointer group"
                        >
                            <div className="w-12 h-12 bg-white/5 rounded-xl flex items-center justify-center mb-6 border border-white/5 group-hover:scale-110 transition-transform">
                                {f.icon}
                            </div>
                            <h3 className="text-xl font-bold mb-3">{f.title}</h3>
                            <p className="text-gray-400 leading-relaxed">{f.desc}</p>
                        </motion.div>
                    ))}
                </div>
            </section>

            {/* How it Works */}
            <section className="py-24 px-6 bg-white/[0.02] border-y border-white/5">
                <div className="max-w-7xl mx-auto">
                    <div className="text-center mb-16">
                        <h2 className="text-4xl font-bold mb-4">How XAI Works</h2>
                        <p className="text-gray-400">The transparent flow of every student interaction.</p>
                    </div>

                    <div className="flex flex-col md:flex-row items-center justify-between gap-8">
                        {[
                            { step: "01", name: "User Query", detail: "Student asks a question" },
                            { step: "02", name: "Intent Analysis", detail: "NLP classifies the intent" },
                            { step: "03", name: "Reasoning", detail: "XAI layer adds transparency" },
                            { step: "04", name: "Output", detail: "Transparent response with confidence" }
                        ].map((step, i) => (
                            <React.Fragment key={i}>
                                <div className="flex flex-col items-center text-center space-y-4 w-full">
                                    <div className="w-16 h-16 rounded-full border-2 border-primary-ext/30 flex items-center justify-center text-2xl font-bold text-primary-ext">
                                        {step.step}
                                    </div>
                                    <h4 className="text-xl font-bold">{step.name}</h4>
                                    <p className="text-gray-500 text-sm">{step.detail}</p>
                                </div>
                                {i < 3 && <ChevronRight className="hidden md:block text-gray-700 shrink-0" />}
                            </React.Fragment>
                        ))}
                    </div>
                </div>
            </section>

            {/* Footer */}
            <footer className="py-20 px-6 border-t border-white/5">
                <div className="max-w-7xl mx-auto flex flex-col md:flex-row justify-between items-center gap-10">
                    <div className="space-y-4">
                        <div className="flex items-center gap-2">
                            <BrainCircuit className="text-primary-ext" size={24} />
                            <span className="font-bold text-lg tracking-tight">XAI Support</span>
                        </div>
                        <p className="text-gray-500 max-w-xs">Building trust between students and artificial intelligence.</p>
                    </div>
                    <div className="flex gap-10">
                        <div className="space-y-4 text-center md:text-left">
                            <h5 className="font-bold">Project</h5>
                            <ul className="text-gray-500 space-y-2">
                                <li><a href="#" className="hover:text-white transition-colors">Documentation</a></li>
                                <li><a href="#" className="hover:text-white transition-colors">Tech Stack</a></li>
                                <li><a href="#" className="hover:text-white transition-colors">API Reference</a></li>
                            </ul>
                        </div>
                        <div className="space-y-4 text-center md:text-left">
                            <h5 className="font-bold">Contact</h5>
                            <div className="flex gap-4">
                                <a href="#" className="text-gray-500 hover:text-white transition-colors"><Github size={20} /></a>
                                <a href="#" className="text-gray-500 hover:text-white transition-colors"><MessageSquare size={20} /></a>
                            </div>
                        </div>
                    </div>
                </div>
                <div className="max-w-7xl mx-auto mt-20 pt-8 border-t border-white/5 text-center text-gray-500 text-sm">
                    © 2026 Explainable AI Student Support Project. All rights reserved.
                </div>
            </footer>
        </div>
    );
};

export default Landing;
