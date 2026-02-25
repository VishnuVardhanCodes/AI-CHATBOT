import React from 'react';
import { motion } from 'framer-motion';
import {
    ArrowRight, BrainCircuit, ShieldCheck, Zap,
    BarChart3, Lock, MessageSquare, Github,
    ChevronRight, Sparkles, Target, Activity
} from 'lucide-react';
import { Link } from 'react-router-dom';

const fadeUp = { hidden: { opacity: 0, y: 28 }, show: { opacity: 1, y: 0 } };

const Landing = () => {
    const features = [
        { icon: <MessageSquare size={20} />, color: 'from-violet-500 to-purple-700', glow: '#8b5cf6', title: "AI Student Support", desc: "Instant, intelligent answers to every academic query powered by a state-of-the-art language model." },
        { icon: <BrainCircuit size={20} />, color: 'from-indigo-500 to-blue-700', glow: '#6366f1', title: "Explainable AI (XAI)", desc: "Every response comes with transparent reasoning — no more black-box AI decisions." },
        { icon: <Zap size={20} />, color: 'from-fuchsia-500 to-pink-600', glow: '#d946ef', title: "Confidence Scoring", desc: "Live confidence percentages on every response so you always know how reliable the answer is." },
        { icon: <BarChart3 size={20} />, color: 'from-cyan-500 to-blue-600', glow: '#06b6d4', title: "Admin Analytics", desc: "Deep insights into student queries, intent distribution, and AI performance metrics." },
        { icon: <Lock size={20} />, color: 'from-emerald-500 to-teal-600', glow: '#10b981', title: "Secure Auth", desc: "Enterprise-grade JWT authentication keeping every student's data private and safe." },
        { icon: <ShieldCheck size={20} />, color: 'from-orange-500 to-amber-500', glow: '#f59e0b', title: "GDPR Compliant", desc: "Built for privacy, transparency, and ethical AI from the ground up." }
    ];

    const steps = [
        { num: '01', name: 'User Query', detail: 'Student asks anything', icon: <MessageSquare size={18} /> },
        { num: '02', name: 'Intent Analysis', detail: 'NLP classifies in real-time', icon: <Target size={18} /> },
        { num: '03', name: 'XAI Reasoning', detail: 'Explainability layer activates', icon: <BrainCircuit size={18} /> },
        { num: '04', name: 'Smart Output', detail: 'Response with full reasoning', icon: <Activity size={18} /> }
    ];

    return (
        <div className="min-h-screen bg-[#060608] overflow-x-hidden">

            {/* ── Ambient Glows ── */}
            <div style={{ position: 'fixed', top: '-200px', left: '-200px', width: '700px', height: '700px', background: 'radial-gradient(circle, rgba(139,92,246,0.1) 0%, transparent 70%)', pointerEvents: 'none', zIndex: 0 }} />
            <div style={{ position: 'fixed', bottom: '-200px', right: '-200px', width: '600px', height: '600px', background: 'radial-gradient(circle, rgba(99,102,241,0.08) 0%, transparent 70%)', pointerEvents: 'none', zIndex: 0 }} />

            {/* ── NAVBAR ── */}
            <nav style={{
                position: 'fixed', top: 0, left: 0, right: 0, zIndex: 50,
                background: 'rgba(6,6,8,0.85)',
                backdropFilter: 'blur(20px)',
                borderBottom: '1px solid rgba(255,255,255,0.07)'
            }}>
                <div style={{ maxWidth: '1200px', margin: '0 auto', padding: '0 24px', height: '64px', display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
                        <div style={{ width: '36px', height: '36px', borderRadius: '10px', background: 'linear-gradient(135deg, #8b5cf6, #6d28d9)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                            <BrainCircuit size={18} color="#fff" />
                        </div>
                        <span style={{ fontWeight: 800, fontSize: '18px', letterSpacing: '-0.3px' }}>
                            <span className="gradient-text">XAI</span> <span style={{ color: '#fff' }}>Support</span>
                        </span>
                    </div>

                    <div style={{ display: 'flex', alignItems: 'center', gap: '32px', fontSize: '14px' }}>
                        <a href="#features" style={{ color: '#9ca3af', textDecoration: 'none' }} onMouseOver={e => e.currentTarget.style.color = '#fff'} onMouseOut={e => e.currentTarget.style.color = '#9ca3af'}>Features</a>
                        <a href="#how-it-works" style={{ color: '#9ca3af', textDecoration: 'none' }} onMouseOver={e => e.currentTarget.style.color = '#fff'} onMouseOut={e => e.currentTarget.style.color = '#9ca3af'}>How It Works</a>
                    </div>

                    <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
                        <Link to="/login" style={{ color: '#9ca3af', textDecoration: 'none', fontSize: '14px', fontWeight: 500 }}>Login</Link>
                        <Link to="/login" className="btn-primary" style={{ padding: '10px 20px', borderRadius: '12px', fontWeight: 700, fontSize: '14px', textDecoration: 'none', display: 'flex', alignItems: 'center', gap: '6px' }}>
                            Get Started <ArrowRight size={15} />
                        </Link>
                    </div>
                </div>
            </nav>

            {/* ── HERO ── */}
            <section style={{ paddingTop: '130px', paddingBottom: '80px', textAlign: 'center', position: 'relative', zIndex: 1 }}>
                <div style={{ maxWidth: '900px', margin: '0 auto', padding: '0 24px' }}>
                    <motion.div initial="hidden" animate="show" variants={fadeUp} transition={{ duration: 0.7 }}>
                        {/* Badge */}
                        <div style={{ display: 'inline-flex', alignItems: 'center', gap: '8px', padding: '6px 16px', borderRadius: '999px', background: 'rgba(139,92,246,0.12)', border: '1px solid rgba(139,92,246,0.3)', color: '#c4b5fd', fontSize: '13px', fontWeight: 600, marginBottom: '32px' }}>
                            <Sparkles size={13} /> Project Explainable AI v1.0 — Now Live
                        </div>

                        {/* Headline */}
                        <h1 style={{ fontSize: 'clamp(42px, 7vw, 80px)', fontWeight: 900, lineHeight: 1.06, letterSpacing: '-1.5px', margin: '0 0 24px', color: '#fff' }}>
                            Transparent AI<br />
                            <span className="gradient-text text-glow">Support for Every</span><br />
                            Student
                        </h1>

                        <p style={{ color: '#9ca3af', fontSize: '17px', lineHeight: 1.7, maxWidth: '580px', margin: '0 auto 40px' }}>
                            An intelligent chatbot that doesn't just answer —&nbsp;
                            <span style={{ color: '#a78bfa', fontWeight: 500 }}>it explains its reasoning</span>.
                            Built for academic transparency and student empowerment.
                        </p>

                        {/* Buttons */}
                        <div style={{ display: 'flex', gap: '14px', justifyContent: 'center', flexWrap: 'wrap', marginBottom: '52px' }}>
                            <Link to="/login" className="btn-primary" style={{ padding: '15px 32px', borderRadius: '14px', fontWeight: 700, fontSize: '16px', textDecoration: 'none', display: 'flex', alignItems: 'center', gap: '8px', boxShadow: '0 0 30px rgba(139,92,246,0.35)' }}>
                                Start Chatting <ArrowRight size={19} />
                            </Link>
                            <a href="#features" style={{ padding: '15px 32px', borderRadius: '14px', fontWeight: 700, fontSize: '16px', textDecoration: 'none', display: 'flex', alignItems: 'center', gap: '8px', background: 'rgba(255,255,255,0.05)', border: '1px solid rgba(255,255,255,0.12)', color: '#e5e7eb' }}>
                                <Activity size={18} style={{ color: '#a78bfa' }} /> Explore Features
                            </a>
                        </div>

                        {/* Stats */}
                        <div style={{ display: 'flex', justifyContent: 'center', gap: '48px', flexWrap: 'wrap' }}>
                            {[{ v: '98.4%', l: 'Accuracy Rate' }, { v: '12.5k+', l: 'Students Served' }, { v: '<100ms', l: 'Avg Response' }].map((s, i) => (
                                <div key={i} style={{ textAlign: 'center' }}>
                                    <div className="gradient-text" style={{ fontSize: '22px', fontWeight: 800 }}>{s.v}</div>
                                    <div style={{ fontSize: '12px', color: '#6b7280', marginTop: '2px' }}>{s.l}</div>
                                </div>
                            ))}
                        </div>
                    </motion.div>
                </div>

                {/* Hero App Mockup */}
                <motion.div
                    initial={{ opacity: 0, y: 40 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.3, duration: 1 }}
                    style={{ maxWidth: '960px', margin: '60px auto 0', padding: '0 24px', position: 'relative', zIndex: 1 }}
                >
                    {/* Glow behind */}
                    <div style={{ position: 'absolute', inset: '-20px', background: 'rgba(139,92,246,0.12)', borderRadius: '32px', filter: 'blur(50px)', zIndex: -1 }} />
                    <div className="glass-morphism" style={{ borderRadius: '24px', overflow: 'hidden' }}>
                        {/* Browser Bar */}
                        <div style={{ background: 'rgba(255,255,255,0.025)', padding: '12px 20px', display: 'flex', alignItems: 'center', gap: '12px', borderBottom: '1px solid rgba(255,255,255,0.06)' }}>
                            <div style={{ display: 'flex', gap: '6px' }}>
                                {['#ef4444', '#eab308', '#22c55e'].map((c, i) => <div key={i} style={{ width: '10px', height: '10px', borderRadius: '50%', background: c, opacity: 0.65 }} />)}
                            </div>
                            <div style={{ flex: 1, background: 'rgba(255,255,255,0.05)', borderRadius: '8px', padding: '5px 14px', fontSize: '12px', color: '#6b7280', fontFamily: 'monospace' }}>
                                localhost:5173/dashboard/chat
                            </div>
                        </div>
                        {/* Mockup body */}
                        <div style={{ display: 'grid', gridTemplateColumns: '180px 1fr', height: '340px' }}>
                            {/* Mini sidebar */}
                            <div style={{ borderRight: '1px solid rgba(255,255,255,0.06)', padding: '20px 14px' }}>
                                <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '24px' }}>
                                    <div style={{ width: '28px', height: '28px', borderRadius: '8px', background: 'linear-gradient(135deg,#8b5cf6,#6d28d9)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                                        <BrainCircuit size={13} color="#fff" />
                                    </div>
                                    <span className="gradient-text" style={{ fontWeight: 800, fontSize: '12px' }}>XAI Support</span>
                                </div>
                                {['Dashboard', 'Chatbot', 'Analytics', 'Settings'].map((item, i) => (
                                    <div key={i} style={{ display: 'flex', alignItems: 'center', gap: '8px', padding: '8px 10px', borderRadius: '8px', marginBottom: '4px', fontSize: '11px', ...(i === 1 ? { background: 'rgba(139,92,246,0.15)', borderLeft: '2px solid #8b5cf6', color: '#c4b5fd', fontWeight: 700 } : { color: '#6b7280' }) }}>
                                        <div style={{ width: '5px', height: '5px', borderRadius: '50%', background: i === 1 ? '#8b5cf6' : '#374151' }} />
                                        {item}
                                        {i === 1 && <span style={{ marginLeft: 'auto', fontSize: '9px', background: 'rgba(139,92,246,0.25)', color: '#c4b5fd', padding: '1px 6px', borderRadius: '99px' }}>Live</span>}
                                    </div>
                                ))}
                            </div>
                            {/* Mini chat */}
                            <div style={{ padding: '20px', display: 'flex', flexDirection: 'column', gap: '14px', overflow: 'hidden' }}>
                                {/* bot msg */}
                                <div style={{ display: 'flex', gap: '10px', alignItems: 'flex-start' }}>
                                    <div style={{ width: '28px', height: '28px', borderRadius: '8px', background: 'rgba(139,92,246,0.2)', border: '1px solid rgba(139,92,246,0.3)', display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0 }}>
                                        <BrainCircuit size={13} color="#a78bfa" />
                                    </div>
                                    <div className="bubble-bot" style={{ borderRadius: '14px 14px 14px 0', padding: '10px 14px', fontSize: '12px', lineHeight: 1.5, maxWidth: '80%' }}>
                                        Hello! 👋 I'm your AI Student Support assistant. How can I help you today?
                                    </div>
                                </div>
                                {/* user msg */}
                                <div style={{ display: 'flex', gap: '10px', alignItems: 'flex-start', justifyContent: 'flex-end' }}>
                                    <div className="bubble-user" style={{ borderRadius: '14px 14px 0 14px', padding: '10px 14px', fontSize: '12px' }}>
                                        What are the exam schedule dates?
                                    </div>
                                    <div style={{ width: '28px', height: '28px', borderRadius: '8px', background: 'linear-gradient(135deg,#8b5cf6,#6d28d9)', display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0 }}>
                                        <span style={{ fontSize: '10px', color: '#fff', fontWeight: 700 }}>JD</span>
                                    </div>
                                </div>
                                {/* bot reply */}
                                <div style={{ display: 'flex', gap: '10px', alignItems: 'flex-start' }}>
                                    <div style={{ width: '28px', height: '28px', borderRadius: '8px', background: 'rgba(139,92,246,0.2)', border: '1px solid rgba(139,92,246,0.3)', display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0 }}>
                                        <BrainCircuit size={13} color="#a78bfa" />
                                    </div>
                                    <div className="bubble-bot" style={{ borderRadius: '14px 14px 14px 0', padding: '10px 14px', fontSize: '12px', lineHeight: 1.5, maxWidth: '80%' }}>
                                        Exams begin on <span style={{ color: '#c4b5fd', fontWeight: 700 }}>April 15th, 2026</span>. The full schedule is posted on the student portal.
                                        <div style={{ marginTop: '8px' }}>
                                            <span style={{ fontSize: '10px', background: 'rgba(139,92,246,0.15)', color: '#c4b5fd', padding: '2px 8px', borderRadius: '99px', border: '1px solid rgba(139,92,246,0.2)' }}>⚡ Confidence: 96%</span>
                                        </div>
                                    </div>
                                </div>
                                {/* typing */}
                                <div style={{ display: 'flex', gap: '4px', alignItems: 'center', paddingLeft: '38px' }}>
                                    {[0, 0.2, 0.4].map((d, i) => <div key={i} className="typing-dot" style={{ width: '7px', height: '7px', background: 'rgba(139,92,246,0.6)', animationDelay: `${d}s` }} />)}
                                </div>
                            </div>
                        </div>
                    </div>
                </motion.div>
            </section>

            {/* ── FEATURES ── */}
            <section id="features" style={{ padding: '100px 24px', position: 'relative', zIndex: 1 }}>
                <div style={{ maxWidth: '1200px', margin: '0 auto' }}>
                    <div style={{ textAlign: 'center', marginBottom: '60px' }}>
                        <div style={{ color: '#a78bfa', fontSize: '12px', fontWeight: 700, textTransform: 'uppercase', letterSpacing: '3px', marginBottom: '12px', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '6px' }}>
                            <Sparkles size={12} /> Capabilities
                        </div>
                        <h2 style={{ fontSize: 'clamp(32px, 5vw, 48px)', fontWeight: 900, color: '#fff', margin: '0 0 16px', letterSpacing: '-0.5px' }}>
                            Built for Academic <span className="gradient-text">Intelligence</span>
                        </h2>
                        <p style={{ color: '#9ca3af', fontSize: '16px', maxWidth: '500px', margin: '0 auto', lineHeight: 1.65 }}>
                            More than automated responses — a transparent, trustworthy AI companion.
                        </p>
                    </div>

                    <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '20px' }}>
                        {features.map((f, i) => (
                            <motion.div
                                key={i}
                                initial={{ opacity: 0, y: 24 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                viewport={{ once: true }}
                                transition={{ delay: i * 0.07, duration: 0.5 }}
                                className="feature-card"
                                style={{ padding: '32px', borderRadius: '20px', cursor: 'default' }}
                            >
                                <div style={{ width: '48px', height: '48px', borderRadius: '14px', background: `linear-gradient(135deg, ${f.color.replace('from-', '').replace('to-', '')})`, backgroundImage: `linear-gradient(135deg, ${f.glow}cc, ${f.glow}66)`, display: 'flex', alignItems: 'center', justifyContent: 'center', color: '#fff', marginBottom: '20px', boxShadow: `0 8px 20px ${f.glow}55`, transition: 'transform 0.25s' }}
                                    onMouseOver={e => e.currentTarget.style.transform = 'scale(1.12)'}
                                    onMouseOut={e => e.currentTarget.style.transform = 'scale(1)'}
                                >
                                    {f.icon}
                                </div>
                                <h3 style={{ fontSize: '17px', fontWeight: 700, color: '#f1f0f7', margin: '0 0 10px' }}>{f.title}</h3>
                                <p style={{ color: '#6b7280', fontSize: '14px', lineHeight: 1.65, margin: 0 }}>{f.desc}</p>
                            </motion.div>
                        ))}
                    </div>
                </div>
            </section>

            {/* ── HOW IT WORKS ── */}
            <section id="how-it-works" style={{ padding: '100px 24px', position: 'relative', zIndex: 1, background: 'rgba(139,92,246,0.03)', borderTop: '1px solid rgba(255,255,255,0.04)', borderBottom: '1px solid rgba(255,255,255,0.04)' }}>
                <div style={{ maxWidth: '1000px', margin: '0 auto', textAlign: 'center' }}>
                    <div style={{ color: '#a78bfa', fontSize: '12px', fontWeight: 700, textTransform: 'uppercase', letterSpacing: '3px', marginBottom: '12px', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '6px' }}>
                        <Activity size={12} /> Process
                    </div>
                    <h2 style={{ fontSize: 'clamp(30px, 4vw, 44px)', fontWeight: 900, color: '#fff', margin: '0 0 14px', letterSpacing: '-0.5px' }}>
                        How <span className="gradient-text">XAI</span> Works
                    </h2>
                    <p style={{ color: '#9ca3af', fontSize: '15px', marginBottom: '60px' }}>The transparent flow from question to insight.</p>

                    <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 0, flexWrap: 'wrap', rowGap: '32px' }}>
                        {steps.map((s, i) => (
                            <React.Fragment key={i}>
                                <motion.div
                                    initial={{ opacity: 0, y: 18 }}
                                    whileInView={{ opacity: 1, y: 0 }}
                                    viewport={{ once: true }}
                                    transition={{ delay: i * 0.12 }}
                                    style={{ textAlign: 'center', width: '180px' }}
                                >
                                    <div style={{ position: 'relative', width: '72px', height: '72px', borderRadius: '18px', background: 'linear-gradient(135deg, rgba(139,92,246,0.18), rgba(99,102,241,0.1))', border: '1px solid rgba(139,92,246,0.25)', display: 'flex', alignItems: 'center', justifyContent: 'center', color: '#c4b5fd', margin: '0 auto 16px', boxShadow: '0 8px 24px rgba(139,92,246,0.18)' }}>
                                        {s.icon}
                                        <span style={{ position: 'absolute', top: '-8px', right: '-8px', width: '20px', height: '20px', borderRadius: '50%', background: 'linear-gradient(135deg,#8b5cf6,#6366f1)', color: '#fff', fontSize: '9px', fontWeight: 800, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>{i + 1}</span>
                                    </div>
                                    <h4 style={{ fontSize: '14px', fontWeight: 700, color: '#f1f0f7', margin: '0 0 6px' }}>{s.name}</h4>
                                    <p style={{ color: '#6b7280', fontSize: '12px', margin: 0, lineHeight: 1.5 }}>{s.detail}</p>
                                </motion.div>
                                {i < 3 && (
                                    <div style={{ width: '60px', display: 'flex', alignItems: 'center', justifyContent: 'center', opacity: 0.4, flexShrink: 0 }}>
                                        <div style={{ height: '1px', width: '40px', background: 'linear-gradient(90deg,#8b5cf6,#6366f1)' }} />
                                        <ChevronRight size={14} color="#8b5cf6" style={{ marginLeft: '-4px' }} />
                                    </div>
                                )}
                            </React.Fragment>
                        ))}
                    </div>
                </div>
            </section>

            {/* ── CTA ── */}
            <section style={{ padding: '100px 24px', position: 'relative', zIndex: 1 }}>
                <div style={{ maxWidth: '800px', margin: '0 auto', textAlign: 'center' }}>
                    <motion.div
                        initial={{ opacity: 0, scale: 0.95 }}
                        whileInView={{ opacity: 1, scale: 1 }}
                        viewport={{ once: true }}
                        className="glass-morphism"
                        style={{ padding: '72px 40px', borderRadius: '28px', position: 'relative', overflow: 'hidden' }}
                    >
                        <div style={{ position: 'absolute', inset: 0, background: 'linear-gradient(135deg, rgba(139,92,246,0.08), rgba(99,102,241,0.05))', pointerEvents: 'none' }} />
                        <div style={{ position: 'relative', zIndex: 1 }}>
                            <h2 style={{ fontSize: 'clamp(28px,4vw,42px)', fontWeight: 900, color: '#fff', margin: '0 0 16px', letterSpacing: '-0.5px' }}>
                                Ready to Experience<br /><span className="gradient-text">Transparent AI?</span>
                            </h2>
                            <p style={{ color: '#9ca3af', fontSize: '16px', margin: '0 0 36px', lineHeight: 1.65 }}>
                                Join thousands of students getting intelligent, explainable support every day.
                            </p>
                            <Link to="/login" className="btn-primary" style={{ padding: '16px 36px', borderRadius: '14px', fontWeight: 700, fontSize: '16px', textDecoration: 'none', display: 'inline-flex', alignItems: 'center', gap: '8px', boxShadow: '0 0 40px rgba(139,92,246,0.4)' }}>
                                Get Started Free <ArrowRight size={19} />
                            </Link>
                        </div>
                    </motion.div>
                </div>
            </section>

            {/* ── FOOTER ── */}
            <footer style={{ borderTop: '1px solid rgba(255,255,255,0.06)', padding: '60px 24px 40px', position: 'relative', zIndex: 1 }}>
                <div style={{ maxWidth: '1200px', margin: '0 auto' }}>
                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', flexWrap: 'wrap', gap: '40px', marginBottom: '48px' }}>
                        <div>
                            <div style={{ display: 'flex', alignItems: 'center', gap: '10px', marginBottom: '12px' }}>
                                <div style={{ width: '34px', height: '34px', borderRadius: '10px', background: 'linear-gradient(135deg,#8b5cf6,#6d28d9)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                                    <BrainCircuit size={17} color="#fff" />
                                </div>
                                <span style={{ fontWeight: 800, fontSize: '17px' }}><span className="gradient-text">XAI</span> <span style={{ color: '#fff' }}>Support</span></span>
                            </div>
                            <p style={{ color: '#6b7280', fontSize: '13px', lineHeight: 1.7, maxWidth: '240px', margin: 0 }}>
                                Building trust between students and artificial intelligence through radical transparency.
                            </p>
                        </div>
                        <div style={{ display: 'flex', gap: '60px', flexWrap: 'wrap' }}>
                            <div>
                                <h5 style={{ color: '#d1d5db', fontSize: '11px', fontWeight: 700, textTransform: 'uppercase', letterSpacing: '2px', margin: '0 0 16px' }}>Project</h5>
                                <ul style={{ listStyle: 'none', padding: 0, margin: 0, display: 'flex', flexDirection: 'column', gap: '10px' }}>
                                    {['Documentation', 'Tech Stack', 'API Reference'].map(l => (
                                        <li key={l}><a href="#" style={{ color: '#6b7280', textDecoration: 'none', fontSize: '14px' }} onMouseOver={e => e.currentTarget.style.color = '#a78bfa'} onMouseOut={e => e.currentTarget.style.color = '#6b7280'}>{l}</a></li>
                                    ))}
                                </ul>
                            </div>
                            <div>
                                <h5 style={{ color: '#d1d5db', fontSize: '11px', fontWeight: 700, textTransform: 'uppercase', letterSpacing: '2px', margin: '0 0 16px' }}>Connect</h5>
                                <div style={{ display: 'flex', gap: '10px' }}>
                                    {[<Github size={17} />, <MessageSquare size={17} />].map((icon, i) => (
                                        <a key={i} href="#" style={{ width: '36px', height: '36px', borderRadius: '10px', background: 'rgba(255,255,255,0.04)', border: '1px solid rgba(255,255,255,0.09)', display: 'flex', alignItems: 'center', justifyContent: 'center', color: '#6b7280', textDecoration: 'none' }} onMouseOver={e => { e.currentTarget.style.background = 'rgba(139,92,246,0.18)'; e.currentTarget.style.color = '#a78bfa'; }} onMouseOut={e => { e.currentTarget.style.background = 'rgba(255,255,255,0.04)'; e.currentTarget.style.color = '#6b7280'; }}>
                                            {icon}
                                        </a>
                                    ))}
                                </div>
                            </div>
                        </div>
                    </div>
                    <div style={{ borderTop: '1px solid rgba(255,255,255,0.05)', paddingTop: '24px', textAlign: 'center', color: '#4b5563', fontSize: '12px' }}>
                        © 2026 Explainable AI Student Support Project. All rights reserved.
                    </div>
                </div>
            </footer>
        </div>
    );
};

export default Landing;
