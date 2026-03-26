import React from 'react';
import { motion } from 'framer-motion';
import {
    ArrowRight, BrainCircuit, ShieldCheck, Zap,
    BarChart3, Lock, MessageSquare, Github,
    ChevronRight, Sparkles, Target, Activity, Search, Info
} from 'lucide-react';
import { Link } from 'react-router-dom';

const fadeUp = { hidden: { opacity: 0, y: 28 }, show: { opacity: 1, y: 0 } };

const Landing = () => {
    const features = [
        { icon: <MessageSquare size={20} />, color: 'from-violet-500 to-purple-700', glow: '#7c3aed', title: "AI Student Support", desc: "Instant, intelligent answers to every academic query powered by a state-of-the-art language model." },
        { icon: <BrainCircuit size={20} />, color: 'from-indigo-500 to-blue-700', glow: '#4f46e5', title: "Explainable AI (XAI)", desc: "Every response comes with transparent reasoning — no more black-box AI decisions." },
        { icon: <Zap size={20} />, color: 'from-fuchsia-500 to-pink-600', glow: '#d946ef', title: "Confidence Scoring", desc: "Live confidence percentages on every response so you always know how reliable the answer is." },
        { icon: <BarChart3 size={20} />, color: 'from-cyan-500 to-blue-600', glow: '#06b6d4', title: "ML Performance", desc: "Real-time accuracy tracking and intent distribution data for system administrators." },
        { icon: <Lock size={20} />, color: 'from-emerald-500 to-teal-600', glow: '#10b981', title: "Secure Access", desc: "Enterprise-grade authentication keeping every student's interaction private and safe." },
        { icon: <ShieldCheck size={20} />, color: 'from-orange-500 to-amber-500', glow: '#f59e0b', title: "Academic Trust", desc: "Built for transparency, accountability, and ethical AI in student support services." }
    ];

    const steps = [
        { num: '01', name: 'User Query', detail: 'Student asks anything', icon: <MessageSquare size={18} /> },
        { num: '02', name: 'Intent Analysis', detail: 'NLP classifies in real-time', icon: <Target size={18} /> },
        { num: '03', name: 'XAI Reasoning', detail: 'Explainability layer activates', icon: <BrainCircuit size={18} /> },
        { num: '04', name: 'Smart Output', detail: 'Response with full reasoning', icon: <Activity size={18} /> }
    ];

    return (
        <div style={{ minHeight: '100vh', background: '#f8fafc', color: '#1e293b', overflowX: 'hidden' }}>

            {/* ── Ambient Glows ── */}
            <div style={{ position: 'fixed', top: '-100px', left: '-100px', width: '600px', height: '600px', background: 'radial-gradient(circle, rgba(124,58,237,0.06) 0%, transparent 70%)', pointerEvents: 'none', zIndex: 0 }} />
            <div style={{ position: 'fixed', bottom: '-100px', right: '-100px', width: '500px', height: '500px', background: 'radial-gradient(circle, rgba(79,70,229,0.05) 0%, transparent 70%)', pointerEvents: 'none', zIndex: 0 }} />

            {/* ── NAVBAR ── */}
            <nav style={{
                position: 'fixed', top: 0, left: 0, right: 0, zIndex: 50,
                background: 'rgba(255,255,255,0.8)',
                backdropFilter: 'blur(20px)',
                borderBottom: '1px solid rgba(0,0,0,0.06)'
            }}>
                <div style={{ maxWidth: '1200px', margin: '0 auto', padding: '0 24px', height: '72px', display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
                        <div style={{ width: '40px', height: '40px', borderRadius: '12px', background: 'linear-gradient(135deg, #7c3aed, #6d28d9)', display: 'flex', alignItems: 'center', justifyContent: 'center', boxShadow: '0 4px 12px rgba(124,58,237,0.2)' }}>
                            <BrainCircuit size={20} color="#fff" />
                        </div>
                        <span style={{ fontWeight: 900, fontSize: '20px', letterSpacing: '-0.5px' }}>
                            <span className="gradient-text">XAI</span> <span style={{ color: '#1e293b' }}>Support</span>
                        </span>
                    </div>

                    <div style={{ display: 'flex', alignItems: 'center', gap: '32px', fontSize: '15px', fontWeight: 600 }}>
                        <a href="#features" style={{ color: '#64748b', textDecoration: 'none', transition: 'color 0.2s' }} onMouseOver={e => e.currentTarget.style.color = '#7c3aed'} onMouseOut={e => e.currentTarget.style.color = '#64748b'}>Features</a>
                        <a href="#how-it-works" style={{ color: '#64748b', textDecoration: 'none', transition: 'color 0.2s' }} onMouseOver={e => e.currentTarget.style.color = '#7c3aed'} onMouseOut={e => e.currentTarget.style.color = '#64748b'}>Methodology</a>
                    </div>

                    <div style={{ display: 'flex', alignItems: 'center', gap: '20px' }}>
                        <Link to="/login" style={{ color: '#64748b', textDecoration: 'none', fontSize: '15px', fontWeight: 700 }}>Login</Link>
                        <Link to="/login" className="btn-primary" style={{ padding: '12px 24px', borderRadius: '14px', fontWeight: 750, fontSize: '14px', textDecoration: 'none', display: 'flex', alignItems: 'center', gap: '8px', boxShadow: '0 8px 20px rgba(124,58,237,0.25)' }}>
                            Launch Dashboard <ArrowRight size={17} />
                        </Link>
                    </div>
                </div>
            </nav>

            {/* ── HERO ── */}
            <section style={{ paddingTop: '160px', paddingBottom: '100px', textAlign: 'center', position: 'relative', zIndex: 1 }}>
                <div style={{ maxWidth: '1000px', margin: '0 auto', padding: '0 24px' }}>
                    <motion.div initial="hidden" animate="show" variants={fadeUp} transition={{ duration: 0.8 }}>

                        <div style={{ display: 'inline-flex', alignItems: 'center', gap: '8px', padding: '8px 16px', borderRadius: '99px', background: 'rgba(124,58,237,0.08)', border: '1px solid rgba(124,58,237,0.15)', color: '#7c3aed', fontSize: '12px', fontWeight: 800, marginBottom: '32px', letterSpacing: '0.5px', textTransform: 'uppercase' }}>
                            <Sparkles size={14} /> The Next Evolution of Student Support
                        </div>

                        <h1 style={{ fontSize: 'clamp(48px, 7vw, 84px)', fontWeight: 900, lineHeight: 1.02, letterSpacing: '-2px', margin: '0 0 28px', color: '#1e293b' }}>
                            Transparent <span className="gradient-text">AI Guidance</span><br />
                            for Every Student
                        </h1>

                        <p style={{ color: '#64748b', fontSize: '19px', lineHeight: 1.6, maxWidth: '640px', margin: '0 auto 48px', fontWeight: 500 }}>
                            An intelligent chatbot that does not just answer —&nbsp;
                            <span style={{ color: '#7c3aed', fontWeight: 700 }}>it explains its reasoning</span>.
                            Built for total academic transparency and student empowerment.
                        </p>

                        <div style={{ display: 'flex', gap: '16px', justifyContent: 'center', flexWrap: 'wrap', marginBottom: '64px' }}>
                            <Link to="/login" className="btn-primary" style={{ padding: '18px 40px', borderRadius: '16px', fontWeight: 800, fontSize: '17px', textDecoration: 'none', display: 'flex', alignItems: 'center', gap: '10px' }}>
                                Start Chatting <ArrowRight size={20} />
                            </Link>
                            <a href="#features" style={{ padding: '18px 40px', borderRadius: '16px', fontWeight: 800, fontSize: '17px', textDecoration: 'none', display: 'flex', alignItems: 'center', gap: '10px', background: '#ffffff', border: '1px solid rgba(0,0,0,0.08)', color: '#1e293b', boxShadow: '0 4px 6px rgba(0,0,0,0.02)' }}>
                                <Activity size={18} style={{ color: '#7c3aed' }} /> Core Features
                            </a>
                        </div>

                        <div style={{ display: 'flex', justifyContent: 'center', gap: '56px', flexWrap: 'wrap' }}>
                            {[{ v: '98.4%', l: 'Accuracy Rate' }, { v: '12.5k+', l: 'Students Active' }, { v: '<100ms', l: 'Avg Response' }].map((s, i) => (
                                <div key={i} style={{ textAlign: 'center' }}>
                                    <div className="gradient-text" style={{ fontSize: '26px', fontWeight: 900 }}>{s.v}</div>
                                    <div style={{ fontSize: '11px', color: '#94a3b8', fontWeight: 800, textTransform: 'uppercase', letterSpacing: '1.5px', marginTop: '4px' }}>{s.l}</div>
                                </div>
                            ))}
                        </div>
                    </motion.div>
                </div>
            </section>

            {/* ── HOW IT WORKS ── */}
            <section id="how-it-works" style={{ padding: '100px 0', background: '#ffffff', position: 'relative', zIndex: 1 }}>
                <div style={{ maxWidth: '1200px', margin: '0 auto', padding: '0 24px' }}>
                    <div style={{ textAlign: 'center', marginBottom: '80px' }}>
                        <h2 style={{ fontSize: '14px', fontWeight: 900, color: '#7c3aed', letterSpacing: '3px', textTransform: 'uppercase', marginBottom: '16px' }}>The Methodology</h2>
                        <h3 style={{ fontSize: '42px', fontWeight: 900, color: '#1e293b', letterSpacing: '-1px' }}>How XAI Reasoning Works</h3>
                    </div>

                    <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(240px, 1fr))', gap: '24px' }}>
                        {steps.map((step, i) => (
                            <div key={i} style={{ position: 'relative', padding: '32px', borderRadius: '24px', background: '#f8fafc', border: '1px solid rgba(0,0,0,0.04)', display: 'flex', flexDirection: 'column', gap: '16px' }}>
                                <div style={{ fontSize: '48px', fontWeight: 900, color: 'rgba(124,58,237,0.06)', position: 'absolute', top: '10px', right: '20px' }}>{step.num}</div>
                                <div style={{ width: '44px', height: '44px', borderRadius: '12px', background: '#fff', border: '1px solid rgba(124,58,237,0.15)', display: 'flex', alignItems: 'center', justifyContent: 'center', color: '#7c3aed' }}>
                                    {step.icon}
                                </div>
                                <div>
                                    <h4 style={{ fontSize: '18px', fontWeight: 800, color: '#1e293b', margin: '0 0 6px' }}>{step.name}</h4>
                                    <p style={{ fontSize: '14px', color: '#64748b', margin: 0, lineHeight: 1.5 }}>{step.detail}</p>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* ── FEATURES ── */}
            <section id="features" style={{ padding: '120px 0', position: 'relative', zIndex: 1 }}>
                <div style={{ maxWidth: '1200px', margin: '0 auto', padding: '0 24px' }}>
                    <div style={{ textAlign: 'center', marginBottom: '80px' }}>
                        <h2 style={{ fontSize: '14px', fontWeight: 900, color: '#7c3aed', letterSpacing: '3px', textTransform: 'uppercase', marginBottom: '16px' }}>Platform Capabilities</h2>
                        <h3 style={{ fontSize: '42px', fontWeight: 900, color: '#1e293b', letterSpacing: '-1px' }}>Powering Higher Education</h3>
                    </div>

                    <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(340px, 1fr))', gap: '32px' }}>
                        {features.map((f, i) => (
                            <motion.div
                                key={i}
                                whileHover={{ y: -8 }}
                                style={{ padding: '40px', borderRadius: '28px', background: '#ffffff', border: '1px solid rgba(0,0,0,0.06)', boxShadow: '0 10px 30px rgba(0,0,0,0.03)', position: 'relative', overflow: 'hidden' }}
                            >
                                <div style={{ width: '56px', height: '56px', borderRadius: '16px', background: 'rgba(124,58,237,0.06)', display: 'flex', alignItems: 'center', justifyContent: 'center', color: '#7c3aed', marginBottom: '24px' }}>
                                    {f.icon}
                                </div>
                                <h4 style={{ fontSize: '22px', fontWeight: 800, color: '#1e293b', marginBottom: '16px' }}>{f.title}</h4>
                                <p style={{ fontSize: '15px', color: '#64748b', lineHeight: 1.7, margin: 0 }}>{f.desc}</p>
                            </motion.div>
                        ))}
                    </div>
                </div>
            </section>

            {/* ── CTA ── */}
            <section style={{ padding: '100px 24px' }}>
                <div style={{ maxWidth: '1000px', margin: '0 auto', padding: '60px', borderRadius: '32px', background: 'linear-gradient(135deg, #7c3aed, #6d28d9)', color: '#fff', textAlign: 'center', position: 'relative', overflow: 'hidden', boxShadow: '0 24px 60px rgba(124,58,237,0.3)' }}>
                    <div style={{ position: 'absolute', top: 0, right: 0, padding: '40px', opacity: 0.1 }}><Sparkles size={160} /></div>
                    <h2 style={{ fontSize: '42px', fontWeight: 900, margin: '0 0 20px', letterSpacing: '-1px' }}>Ready for Intelligent Support?</h2>
                    <p style={{ fontSize: '18px', opacity: 0.9, maxWidth: '500px', margin: '0 auto 40px' }}>Join the next generation of academic support with the most transparent AI available.</p>
                    <Link to="/login" style={{ display: 'inline-flex', alignItems: 'center', gap: '10px', padding: '18px 48px', borderRadius: '16px', background: '#ffffff', color: '#7c3aed', fontWeight: 800, fontSize: '17px', textDecoration: 'none', boxShadow: '0 10px 25px rgba(0,0,0,0.1)' }}>
                        Launch Assistant <ArrowRight size={20} />
                    </Link>
                </div>
            </section>

            {/* ── FOOTER ── */}
            <footer style={{ padding: '60px 24px', borderTop: '1px solid rgba(0,0,0,0.06)', background: '#ffffff' }}>
                <div style={{ maxWidth: '1200px', margin: '0 auto', display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '24px' }}>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
                        <BrainCircuit size={24} color="#7c3aed" />
                        <span style={{ fontWeight: 800, fontSize: '16px', color: '#1e293b' }}>XAI Support</span>
                    </div>
                    <div style={{ fontSize: '14px', color: '#94a3b8', fontWeight: 500 }}>© 2026 VishnuVardhanCodes. All Rights Reserved.</div>
                    <div style={{ display: 'flex', gap: '20px' }}>
                        <Github size={20} color="#94a3b8" />
                    </div>
                </div>
            </footer>
        </div>
    );
};

export default Landing;
