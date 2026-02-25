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
    ChevronRight,
    Sparkles,
    Target,
    Activity
} from 'lucide-react';
import { Link } from 'react-router-dom';

const Particle = ({ style }) => (
    <div
        className="absolute rounded-full pointer-events-none"
        style={{
            width: Math.random() * 4 + 2 + 'px',
            height: Math.random() * 4 + 2 + 'px',
            background: `rgba(139, 92, 246, ${Math.random() * 0.5 + 0.1})`,
            animation: `particle-drift ${Math.random() * 15 + 10}s linear infinite`,
            animationDelay: `${Math.random() * 10}s`,
            left: `${Math.random() * 100}%`,
            top: `${Math.random() * 100}%`,
            ...style
        }}
    />
);

const Landing = () => {
    const features = [
        {
            icon: <MessageSquare size={22} />,
            color: 'from-violet-500 to-purple-700',
            glow: 'rgba(139,92,246,0.4)',
            title: "AI Student Support",
            desc: "Instant, intelligent answers to every academic query — powered by a state-of-the-art language model."
        },
        {
            icon: <BrainCircuit size={22} />,
            color: 'from-indigo-500 to-blue-700',
            glow: 'rgba(99,102,241,0.4)',
            title: "Explainable AI (XAI)",
            desc: "Every response comes with transparent reasoning. No more black-box AI — understand the logic behind every answer."
        },
        {
            icon: <Zap size={22} />,
            color: 'from-fuchsia-500 to-pink-700',
            glow: 'rgba(217,70,239,0.4)',
            title: "Confidence Scoring",
            desc: "Live confidence levels for every response, so you always know when to double-check."
        },
        {
            icon: <BarChart3 size={22} />,
            color: 'from-cyan-500 to-blue-600',
            glow: 'rgba(6,182,212,0.4)',
            title: "Admin Analytics",
            desc: "Deep insights into student queries, intent distribution, and AI performance metrics."
        },
        {
            icon: <Lock size={22} />,
            color: 'from-emerald-500 to-teal-700',
            glow: 'rgba(16,185,129,0.4)',
            title: "Secure Auth",
            desc: "Enterprise-grade JWT authentication to keep student data private and secure."
        },
        {
            icon: <ShieldCheck size={22} />,
            color: 'from-orange-500 to-amber-600',
            glow: 'rgba(245,158,11,0.4)',
            title: "GDPR Compliant",
            desc: "Built from the ground up with privacy, transparency, and ethics at its core."
        }
    ];

    const steps = [
        { step: "01", name: "User Query", detail: "Student asks any academic question", icon: <MessageSquare size={20} /> },
        { step: "02", name: "Intent Analysis", detail: "NLP classifies the intent in real-time", icon: <Target size={20} /> },
        { step: "03", name: "XAI Reasoning", detail: "Explainability layer adds transparency", icon: <BrainCircuit size={20} /> },
        { step: "04", name: "Smart Output", detail: "Confident response with full reasoning", icon: <Activity size={20} /> }
    ];

    return (
        <div className="min-h-screen bg-hero-pattern bg-grid relative overflow-x-hidden">
            {/* Ambient particles */}
            {Array.from({ length: 12 }).map((_, i) => (
                <Particle key={i} />
            ))}

            {/* Background ambient orbs */}
            <div className="fixed top-0 left-0 w-[800px] h-[800px] bg-violet-600/8 blur-[200px] rounded-full pointer-events-none -translate-x-1/2 -translate-y-1/2" />
            <div className="fixed bottom-0 right-0 w-[600px] h-[600px] bg-indigo-600/6 blur-[180px] rounded-full pointer-events-none translate-x-1/3 translate-y-1/3" />

            {/* ─── NAVIGATION ─── */}
            <nav className="fixed top-0 w-full z-50 glass border-b border-white/[0.06] px-6 py-4">
                <div className="max-w-7xl mx-auto flex justify-between items-center">
                    <div className="flex items-center gap-3">
                        <div className="w-9 h-9 rounded-xl icon-gradient flex items-center justify-center animate-glow-pulse">
                            <BrainCircuit className="text-primary-ext" size={20} />
                        </div>
                        <span className="font-bold text-xl tracking-tight">
                            <span className="gradient-text">XAI</span> Support
                        </span>
                    </div>

                    <div className="hidden md:flex items-center gap-8 text-sm font-medium text-gray-400">
                        <a href="#features" className="hover:text-white transition-colors">Features</a>
                        <a href="#how-it-works" className="hover:text-white transition-colors">How It Works</a>
                        <a href="#" className="hover:text-white transition-colors">Docs</a>
                    </div>

                    <div className="flex items-center gap-3">
                        <Link to="/login" className="text-gray-400 hover:text-white transition-colors text-sm font-medium px-4 py-2">
                            Login
                        </Link>
                        <Link
                            to="/login"
                            className="btn-primary px-5 py-2.5 rounded-xl font-semibold text-sm flex items-center gap-2"
                        >
                            Get Started <ArrowRight size={16} />
                        </Link>
                    </div>
                </div>
            </nav>

            {/* ─── HERO SECTION ─── */}
            <section className="pt-36 pb-24 px-6 max-w-7xl mx-auto flex flex-col items-center text-center relative">
                <motion.div
                    initial={{ opacity: 0, y: 30 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.9, ease: [0.4, 0, 0.2, 1] }}
                    className="space-y-8 max-w-5xl"
                >
                    {/* Badge */}
                    <motion.div
                        initial={{ opacity: 0, scale: 0.8 }}
                        animate={{ opacity: 1, scale: 1 }}
                        transition={{ delay: 0.1, duration: 0.5 }}
                        className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full border border-violet-500/30 bg-violet-500/10 text-violet-300 text-sm font-medium"
                    >
                        <Sparkles size={14} className="text-violet-400" />
                        Project Explainable AI v1.0 — Now Live
                    </motion.div>

                    {/* Headline */}
                    <h1 className="text-6xl md:text-8xl font-black tracking-tight leading-[1.05]">
                        <span className="text-white">Transparent AI</span>
                        <br />
                        <span className="gradient-text text-glow">Support for Every</span>
                        <br />
                        <span className="text-white">Student</span>
                    </h1>

                    <p className="text-gray-400 text-lg md:text-xl max-w-2xl mx-auto leading-relaxed">
                        An intelligent chatbot that doesn't just answer — it <span className="text-violet-400 font-medium">explains its reasoning</span>.
                        Built for academic transparency and student empowerment.
                    </p>

                    {/* CTA Buttons */}
                    <div className="flex flex-col sm:flex-row gap-4 justify-center pt-4">
                        <Link
                            to="/login"
                            className="btn-primary px-8 py-4 rounded-2xl font-bold text-lg flex items-center justify-center gap-2 shadow-2xl shadow-violet-500/30"
                        >
                            Start Chatting <ArrowRight size={20} />
                        </Link>
                        <button className="glass-2 px-8 py-4 rounded-2xl font-bold text-lg hover:bg-white/10 transition-all flex items-center justify-center gap-2 border-gradient">
                            <Activity size={20} className="text-violet-400" />
                            View Analytics Demo
                        </button>
                    </div>

                    {/* Social proof */}
                    <div className="flex items-center justify-center gap-8 pt-6 text-sm text-gray-500">
                        {[
                            { val: '98.4%', label: 'Accuracy Rate' },
                            { val: '12.5k+', label: 'Students Served' },
                            { val: '<100ms', label: 'Avg Response' }
                        ].map((s, i) => (
                            <div key={i} className="text-center">
                                <div className="text-xl font-bold gradient-text">{s.val}</div>
                                <div className="text-xs mt-0.5">{s.label}</div>
                            </div>
                        ))}
                    </div>
                </motion.div>

                {/* Hero Mockup */}
                <motion.div
                    initial={{ opacity: 0, y: 40, scale: 0.95 }}
                    animate={{ opacity: 1, y: 0, scale: 1 }}
                    transition={{ delay: 0.3, duration: 1.2, ease: [0.4, 0, 0.2, 1] }}
                    className="mt-20 w-full max-w-5xl relative"
                >
                    {/* Glow behind mockup */}
                    <div className="absolute -inset-4 bg-violet-600/15 blur-[60px] rounded-3xl" />
                    <div className="relative glass-morphism rounded-3xl overflow-hidden border border-white/10">
                        {/* Fake browser bar */}
                        <div className="bg-white/[0.03] px-4 py-3 flex items-center gap-3 border-b border-white/5">
                            <div className="flex gap-1.5">
                                <div className="w-3 h-3 rounded-full bg-red-500/60" />
                                <div className="w-3 h-3 rounded-full bg-yellow-500/60" />
                                <div className="w-3 h-3 rounded-full bg-green-500/60" />
                            </div>
                            <div className="flex-1 bg-white/5 rounded-lg py-1.5 px-4 text-xs text-gray-500 font-mono">
                                localhost:5173/dashboard/chat
                            </div>
                        </div>
                        {/* Mock chat interface */}
                        <div className="grid grid-cols-3 h-80">
                            {/* Sidebar preview */}
                            <div className="border-r border-white/5 p-4 space-y-3 hidden md:block">
                                <div className="flex items-center gap-2 mb-5">
                                    <div className="w-7 h-7 rounded-lg icon-gradient flex items-center justify-center">
                                        <BrainCircuit size={14} className="text-violet-400" />
                                    </div>
                                    <span className="text-xs font-bold gradient-text">XAI Support</span>
                                </div>
                                {['Dashboard', 'Chatbot', 'Analytics', 'Settings'].map((item, i) => (
                                    <div key={i} className={`flex items-center gap-2 px-3 py-2 rounded-lg text-xs ${i === 1 ? 'sidebar-active text-violet-300' : 'text-gray-500'}`}>
                                        <div className={`w-1.5 h-1.5 rounded-full ${i === 1 ? 'bg-violet-400' : 'bg-gray-700'}`} />
                                        {item}
                                    </div>
                                ))}
                            </div>
                            {/* Chat preview */}
                            <div className="col-span-2 md:col-span-2 p-4 space-y-3 flex flex-col">
                                <div className="flex items-start gap-2">
                                    <div className="w-6 h-6 rounded-full bg-violet-600/30 flex-shrink-0 border border-violet-500/30 flex items-center justify-center">
                                        <BrainCircuit size={10} className="text-violet-400" />
                                    </div>
                                    <div className="bubble-bot rounded-2xl rounded-tl-none px-4 py-2.5 text-xs max-w-[80%]">
                                        Hello! I'm your AI Student Support assistant. How can I help you today? 👋
                                    </div>
                                </div>
                                <div className="flex items-start gap-2 justify-end">
                                    <div className="bubble-user rounded-2xl rounded-tr-none px-4 py-2.5 text-xs">
                                        What are the exam schedule dates?
                                    </div>
                                </div>
                                <div className="flex items-start gap-2">
                                    <div className="w-6 h-6 rounded-full bg-violet-600/30 flex-shrink-0 border border-violet-500/30 flex items-center justify-center">
                                        <BrainCircuit size={10} className="text-violet-400" />
                                    </div>
                                    <div className="bubble-bot rounded-2xl rounded-tl-none px-4 py-2.5 text-xs max-w-[80%]">
                                        Exams begin on <span className="text-violet-300 font-semibold">April 15th, 2026</span>. The schedule has been posted on the student portal...
                                        <div className="flex gap-1 mt-2">
                                            <span className="px-2 py-0.5 bg-violet-500/10 text-violet-300 rounded-full text-[10px] border border-violet-500/20">Confidence: 96%</span>
                                        </div>
                                    </div>
                                </div>
                                {/* Loading dots */}
                                <div className="flex gap-1 mt-auto ml-8">
                                    {[0, 0.2, 0.4].map((d, i) => (
                                        <div key={i} className="w-2 h-2 rounded-full bg-violet-400 typing-dot" style={{ animationDelay: `${d}s` }} />
                                    ))}
                                </div>
                            </div>
                        </div>
                    </div>
                </motion.div>
            </section>

            {/* ─── FEATURES SECTION ─── */}
            <section id="features" className="py-28 px-6 max-w-7xl mx-auto">
                <div className="text-center mb-16 space-y-4">
                    <motion.span
                        initial={{ opacity: 0 }}
                        whileInView={{ opacity: 1 }}
                        viewport={{ once: true }}
                        className="inline-flex items-center gap-2 text-violet-400 text-sm font-semibold uppercase tracking-widest"
                    >
                        <Sparkles size={14} /> Capabilities
                    </motion.span>
                    <motion.h2
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        className="text-4xl md:text-5xl font-black"
                    >
                        Built for Academic <span className="gradient-text">Intelligence</span>
                    </motion.h2>
                    <motion.p
                        initial={{ opacity: 0 }}
                        whileInView={{ opacity: 1 }}
                        viewport={{ once: true }}
                        transition={{ delay: 0.2 }}
                        className="text-gray-400 max-w-xl mx-auto text-lg"
                    >
                        More than automated responses — a transparent, trustworthy AI companion for every student.
                    </motion.p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                    {features.map((f, i) => (
                        <motion.div
                            key={i}
                            initial={{ opacity: 0, y: 30 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ delay: i * 0.08, duration: 0.6 }}
                            className="feature-card p-8 rounded-2xl cursor-pointer group"
                        >
                            <div
                                className={`w-12 h-12 rounded-xl bg-gradient-to-br ${f.color} flex items-center justify-center mb-6 text-white shadow-lg group-hover:scale-110 transition-transform duration-300`}
                                style={{ boxShadow: `0 8px 24px ${f.glow}` }}
                            >
                                {f.icon}
                            </div>
                            <h3 className="text-xl font-bold mb-3 group-hover:text-violet-300 transition-colors">{f.title}</h3>
                            <p className="text-gray-400 leading-relaxed text-sm">{f.desc}</p>
                        </motion.div>
                    ))}
                </div>
            </section>

            {/* ─── HOW IT WORKS ─── */}
            <section id="how-it-works" className="py-28 px-6 relative">
                <div className="absolute inset-0 bg-gradient-to-b from-transparent via-violet-900/5 to-transparent pointer-events-none" />
                <div className="max-w-7xl mx-auto">
                    <div className="text-center mb-16">
                        <div className="inline-flex items-center gap-2 text-violet-400 text-sm font-semibold uppercase tracking-widest mb-4">
                            <Activity size={14} /> Process
                        </div>
                        <h2 className="text-4xl md:text-5xl font-black mb-4">
                            How <span className="gradient-text">XAI</span> Works
                        </h2>
                        <p className="text-gray-400 text-lg">The transparent flow from question to insight.</p>
                    </div>

                    <div className="flex flex-col md:flex-row items-center justify-center gap-0">
                        {steps.map((step, i) => (
                            <React.Fragment key={i}>
                                <motion.div
                                    initial={{ opacity: 0, y: 20 }}
                                    whileInView={{ opacity: 1, y: 0 }}
                                    viewport={{ once: true }}
                                    transition={{ delay: i * 0.15 }}
                                    className="flex flex-col items-center text-center space-y-4 w-full max-w-[200px] relative"
                                >
                                    <div className="relative">
                                        <div className="w-20 h-20 rounded-2xl icon-gradient flex items-center justify-center text-violet-300 shadow-lg shadow-violet-500/20 border border-violet-500/20">
                                            {step.icon}
                                        </div>
                                        <span className="absolute -top-2 -right-2 w-6 h-6 rounded-full bg-gradient-to-br from-violet-500 to-indigo-600 text-white text-[10px] font-bold flex items-center justify-center shadow-lg">
                                            {i + 1}
                                        </span>
                                    </div>
                                    <h4 className="text-lg font-bold">{step.name}</h4>
                                    <p className="text-gray-500 text-sm leading-relaxed">{step.detail}</p>
                                </motion.div>
                                {i < 3 && (
                                    <div className="hidden md:flex items-center mx-2 text-gray-700">
                                        <div className="w-16 h-px bg-gradient-to-r from-violet-500/30 to-indigo-500/30" />
                                        <ChevronRight size={16} className="text-violet-600 -ml-1" />
                                    </div>
                                )}
                            </React.Fragment>
                        ))}
                    </div>
                </div>
            </section>

            {/* ─── CTA SECTION ─── */}
            <section className="py-24 px-6">
                <div className="max-w-4xl mx-auto text-center">
                    <motion.div
                        initial={{ opacity: 0, scale: 0.95 }}
                        whileInView={{ opacity: 1, scale: 1 }}
                        viewport={{ once: true }}
                        className="glass-morphism rounded-3xl p-16 relative overflow-hidden border-gradient"
                    >
                        <div className="absolute inset-0 bg-gradient-to-br from-violet-600/10 to-indigo-600/5 pointer-events-none" />
                        <div className="relative z-10 space-y-6">
                            <h2 className="text-4xl md:text-5xl font-black">
                                Ready to Experience <br />
                                <span className="gradient-text">Transparent AI?</span>
                            </h2>
                            <p className="text-gray-400 text-lg max-w-xl mx-auto">
                                Join thousands of students getting intelligent, explainable support every day.
                            </p>
                            <div className="flex flex-col sm:flex-row gap-4 justify-center pt-4">
                                <Link to="/login" className="btn-primary px-8 py-4 rounded-2xl font-bold text-lg flex items-center justify-center gap-2 shadow-2xl shadow-violet-500/30">
                                    Get Started Free <ArrowRight size={20} />
                                </Link>
                            </div>
                        </div>
                    </motion.div>
                </div>
            </section>

            {/* ─── FOOTER ─── */}
            <footer className="py-16 px-6 border-t border-white/[0.06]">
                <div className="max-w-7xl mx-auto">
                    <div className="flex flex-col md:flex-row justify-between items-start gap-10">
                        <div className="space-y-4">
                            <div className="flex items-center gap-3">
                                <div className="w-9 h-9 rounded-xl icon-gradient flex items-center justify-center">
                                    <BrainCircuit className="text-violet-400" size={20} />
                                </div>
                                <span className="font-bold text-lg"><span className="gradient-text">XAI</span> Support</span>
                            </div>
                            <p className="text-gray-500 max-w-xs leading-relaxed text-sm">
                                Building trust between students and artificial intelligence through radical transparency.
                            </p>
                        </div>
                        <div className="flex gap-16">
                            <div className="space-y-4">
                                <h5 className="font-bold text-sm text-gray-300 uppercase tracking-widest">Project</h5>
                                <ul className="text-gray-500 space-y-2.5 text-sm">
                                    {['Documentation', 'Tech Stack', 'API Reference'].map(l => (
                                        <li key={l}><a href="#" className="hover:text-violet-400 transition-colors">{l}</a></li>
                                    ))}
                                </ul>
                            </div>
                            <div className="space-y-4">
                                <h5 className="font-bold text-sm text-gray-300 uppercase tracking-widest">Contact</h5>
                                <div className="flex gap-4">
                                    <a href="#" className="w-9 h-9 rounded-lg glass hover:bg-violet-500/20 flex items-center justify-center text-gray-500 hover:text-violet-400 transition-all">
                                        <Github size={18} />
                                    </a>
                                    <a href="#" className="w-9 h-9 rounded-lg glass hover:bg-violet-500/20 flex items-center justify-center text-gray-500 hover:text-violet-400 transition-all">
                                        <MessageSquare size={18} />
                                    </a>
                                </div>
                            </div>
                        </div>
                    </div>
                    <div className="mt-12 pt-8 border-t border-white/[0.04] text-center text-gray-600 text-xs">
                        © 2026 Explainable AI Student Support Project. All rights reserved.
                    </div>
                </div>
            </footer>
        </div>
    );
};

export default Landing;
