import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Mail, Lock, Eye, EyeOff, BrainCircuit, ArrowRight, Zap, ShieldCheck, BarChart3, Sparkles } from 'lucide-react';
import { Link, useNavigate } from 'react-router-dom';
import axios from 'axios';

const Login = () => {
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [showPassword, setShowPassword] = useState(false);
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState('');
    const navigate = useNavigate();

    const handleLogin = async (e) => {
        e.preventDefault();
        setLoading(true);
        setError('');
        try {
            const formData = new FormData();
            formData.append('username', email);
            formData.append('password', password);
            await axios.post('http://localhost:8000/auth/login', formData);
            navigate('/dashboard/chat');
        } catch (err) {
            setError('Invalid credentials. Please try again.');
            setLoading(false);
        }
    };

    const orbitDots = [
        { angle: 0, color: '#8b5cf6', size: 10 },
        { angle: 90, color: '#6366f1', size: 8 },
        { angle: 180, color: '#d946ef', size: 9 },
        { angle: 270, color: '#06b6d4', size: 7 }
    ];

    const stats = [
        { val: '98.4%', label: 'AI Accuracy', color: '#8b5cf6' },
        { val: '12.5k+', label: 'Students', color: '#6366f1' },
        { val: '<100ms', label: 'Response', color: '#d946ef' }
    ];

    return (
        <div style={{ minHeight: '100vh', display: 'flex', alignItems: 'stretch', background: '#060608', overflow: 'hidden' }}>

            {/* ── LEFT ILLUSTRATION PANEL ── */}
            <div style={{ display: 'none', flex: 1, flexDirection: 'column', alignItems: 'center', justifyContent: 'center', position: 'relative', background: 'linear-gradient(160deg, #0a0715 0%, #060608 100%)', borderRight: '1px solid rgba(255,255,255,0.06)', padding: '60px 40px' }}
                className="lg-panel">
                <style>{`.lg-panel { display: flex !important; } @media (max-width: 1023px) { .lg-panel { display: none !important; } }`}</style>

                {/* Gradient orb */}
                <div style={{ position: 'absolute', top: '50%', left: '50%', transform: 'translate(-50%, -50%)', width: '360px', height: '360px', borderRadius: '50%', background: 'radial-gradient(circle, rgba(139,92,246,0.14) 0%, transparent 70%)', pointerEvents: 'none' }} />

                {/* Orbit animation */}
                <div style={{ position: 'relative', width: '160px', height: '160px', marginBottom: '48px' }}>
                    {/* Center icon */}
                    <div style={{ position: 'absolute', inset: 0, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                        <div style={{ width: '80px', height: '80px', borderRadius: '22px', background: 'linear-gradient(135deg, #8b5cf6, #6d28d9)', display: 'flex', alignItems: 'center', justifyContent: 'center', boxShadow: '0 0 40px rgba(139,92,246,0.5)' }}>
                            <BrainCircuit size={36} color="#fff" />
                        </div>
                    </div>
                    {/* Orbit ring */}
                    <div style={{ position: 'absolute', inset: '-8px', borderRadius: '50%', border: '1px dashed rgba(139,92,246,0.25)' }} />
                    {/* Orbiting dots */}
                    {orbitDots.map((dot, i) => (
                        <motion.div
                            key={i}
                            animate={{ rotate: 360 }}
                            transition={{ duration: 3 + i * 0.5, repeat: Infinity, ease: 'linear', delay: i * 0.4 }}
                            style={{ position: 'absolute', inset: '-8px', display: 'flex', alignItems: 'flex-start', justifyContent: 'center' }}
                        >
                            <div style={{ width: `${dot.size}px`, height: `${dot.size}px`, borderRadius: '50%', background: dot.color, boxShadow: `0 0 10px ${dot.color}`, marginTop: '0px', transform: `rotate(${dot.angle}deg) translateY(-${8}px)` }} />
                        </motion.div>
                    ))}
                </div>

                <h2 style={{ fontSize: '28px', fontWeight: 900, color: '#fff', textAlign: 'center', marginBottom: '12px', letterSpacing: '-0.5px' }}>
                    Welcome to <span className="gradient-text">XAI Support</span>
                </h2>
                <p style={{ color: '#6b7280', textAlign: 'center', fontSize: '14px', lineHeight: 1.7, maxWidth: '280px', marginBottom: '40px' }}>
                    The transparent AI assistant that explains every answer.
                </p>

                {/* Stats */}
                <div style={{ display: 'flex', gap: '16px', flexWrap: 'wrap', justifyContent: 'center', marginBottom: '36px' }}>
                    {stats.map((s, i) => (
                        <div key={i} style={{ textAlign: 'center', padding: '14px 20px', borderRadius: '14px', background: 'rgba(255,255,255,0.03)', border: '1px solid rgba(255,255,255,0.07)' }}>
                            <div style={{ fontSize: '20px', fontWeight: 800, color: s.color }}>{s.val}</div>
                            <div style={{ fontSize: '10px', color: '#6b7280', fontWeight: 600, marginTop: '3px' }}>{s.label}</div>
                        </div>
                    ))}
                </div>

                {/* Feature pills */}
                <div style={{ display: 'flex', flexWrap: 'wrap', gap: '8px', justifyContent: 'center' }}>
                    {[
                        { icon: <Zap size={11} />, label: 'XAI Powered' },
                        { icon: <BarChart3 size={11} />, label: 'Confidence Scoring' },
                        { icon: <ShieldCheck size={11} />, label: 'Secure JWT' }
                    ].map((p, i) => (
                        <div key={i} style={{ display: 'flex', alignItems: 'center', gap: '5px', padding: '5px 12px', borderRadius: '99px', background: 'rgba(139,92,246,0.1)', border: '1px solid rgba(139,92,246,0.2)', color: '#c4b5fd', fontSize: '11px', fontWeight: 600 }}>
                            {p.icon} {p.label}
                        </div>
                    ))}
                </div>
            </div>

            {/* ── RIGHT FORM PANEL ── */}
            <div style={{ flex: 1, display: 'flex', alignItems: 'center', justifyContent: 'center', padding: '40px 24px', position: 'relative' }}>
                <div style={{ position: 'absolute', top: '5%', right: '10%', width: '300px', height: '300px', borderRadius: '50%', background: 'radial-gradient(circle, rgba(139,92,246,0.07) 0%, transparent 70%)', pointerEvents: 'none' }} />

                <motion.div
                    initial={{ opacity: 0, y: 24 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.6 }}
                    style={{ width: '100%', maxWidth: '440px', position: 'relative', zIndex: 1 }}
                >
                    {/* Logo (mobile only) */}
                    <div style={{ display: 'flex', alignItems: 'center', gap: '10px', marginBottom: '36px' }}>
                        <div style={{ width: '40px', height: '40px', borderRadius: '12px', background: 'linear-gradient(135deg,#8b5cf6,#6d28d9)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                            <BrainCircuit size={20} color="#fff" />
                        </div>
                        <div>
                            <div style={{ fontWeight: 800, fontSize: '16px', color: '#f1f0f7' }}>XAI Support</div>
                            <div style={{ fontSize: '10px', color: '#6b7280' }}>Explainable AI Chatbot</div>
                        </div>
                    </div>

                    {/* Heading */}
                    <div style={{ marginBottom: '36px' }}>
                        <div style={{ display: 'inline-flex', alignItems: 'center', gap: '6px', padding: '4px 12px', borderRadius: '99px', background: 'rgba(139,92,246,0.1)', border: '1px solid rgba(139,92,246,0.25)', fontSize: '11px', fontWeight: 600, color: '#c4b5fd', marginBottom: '16px' }}>
                            <Sparkles size={10} /> Secure Login
                        </div>
                        <h1 style={{ fontSize: '32px', fontWeight: 900, color: '#fff', margin: '0 0 8px', letterSpacing: '-0.5px' }}>Welcome back</h1>
                        <p style={{ color: '#6b7280', fontSize: '14px', margin: 0 }}>Sign in to your student account</p>
                    </div>

                    {/* Error */}
                    {error && (
                        <div style={{ marginBottom: '20px', padding: '12px 16px', borderRadius: '12px', background: 'rgba(239,68,68,0.1)', border: '1px solid rgba(239,68,68,0.25)', color: '#f87171', fontSize: '13px' }}>
                            {error}
                        </div>
                    )}

                    {/* Form */}
                    <form onSubmit={handleLogin} style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
                        {/* Email */}
                        <div style={{ position: 'relative' }}>
                            <Mail size={16} style={{ position: 'absolute', left: '16px', top: '50%', transform: 'translateY(-50%)', color: '#4b5563', pointerEvents: 'none' }} />
                            <input
                                type="email"
                                required
                                placeholder="student@university.edu"
                                value={email}
                                onChange={e => setEmail(e.target.value)}
                                className="input-glow"
                                style={{ width: '100%', background: 'rgba(255,255,255,0.04)', border: '1px solid rgba(255,255,255,0.09)', borderRadius: '14px', padding: '14px 16px 14px 44px', color: '#f1f0f7', fontSize: '14px', outline: 'none', boxSizing: 'border-box' }}
                            />
                        </div>

                        {/* Password */}
                        <div style={{ position: 'relative' }}>
                            <Lock size={16} style={{ position: 'absolute', left: '16px', top: '50%', transform: 'translateY(-50%)', color: '#4b5563', pointerEvents: 'none' }} />
                            <input
                                type={showPassword ? 'text' : 'password'}
                                required
                                placeholder="••••••••"
                                value={password}
                                onChange={e => setPassword(e.target.value)}
                                className="input-glow"
                                style={{ width: '100%', background: 'rgba(255,255,255,0.04)', border: '1px solid rgba(255,255,255,0.09)', borderRadius: '14px', padding: '14px 48px 14px 44px', color: '#f1f0f7', fontSize: '14px', outline: 'none', boxSizing: 'border-box' }}
                            />
                            <button type="button" onClick={() => setShowPassword(!showPassword)} style={{ position: 'absolute', right: '16px', top: '50%', transform: 'translateY(-50%)', background: 'none', border: 'none', cursor: 'pointer', color: '#4b5563', padding: 0, display: 'flex' }}>
                                {showPassword ? <EyeOff size={16} /> : <Eye size={16} />}
                            </button>
                        </div>

                        {/* Forgot */}
                        <div style={{ textAlign: 'right', marginTop: '-4px' }}>
                            <a href="#" style={{ fontSize: '12px', color: '#a78bfa', textDecoration: 'none' }}>Forgot password?</a>
                        </div>

                        {/* Submit */}
                        <button
                            type="submit"
                            disabled={loading}
                            className="btn-primary"
                            style={{ width: '100%', padding: '15px', borderRadius: '14px', fontSize: '15px', fontWeight: 700, cursor: loading ? 'not-allowed' : 'pointer', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '8px', opacity: loading ? 0.75 : 1, marginTop: '4px' }}
                        >
                            {loading ? 'Authenticating…' : (<>Sign In <ArrowRight size={17} /></>)}
                        </button>
                    </form>

                    {/* Divider */}
                    <div style={{ display: 'flex', alignItems: 'center', gap: '16px', margin: '28px 0' }}>
                        <div style={{ flex: 1, height: '1px', background: 'rgba(255,255,255,0.08)' }} />
                        <span style={{ color: '#4b5563', fontSize: '12px' }}>or continue with</span>
                        <div style={{ flex: 1, height: '1px', background: 'rgba(255,255,255,0.08)' }} />
                    </div>

                    {/* OAuth */}
                    <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '12px' }}>
                        {['Google', 'Microsoft'].map(name => (
                            <button key={name} style={{ padding: '12px', borderRadius: '12px', background: 'rgba(255,255,255,0.04)', border: '1px solid rgba(255,255,255,0.09)', color: '#d1d5db', fontSize: '13px', fontWeight: 600, cursor: 'pointer', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '8px' }}>
                                <span style={{ fontSize: '15px' }}>{name === 'Google' ? '🅖' : '🪟'}</span>
                                {name}
                            </button>
                        ))}
                    </div>

                    {/* Register link */}
                    <p style={{ textAlign: 'center', color: '#6b7280', fontSize: '13px', marginTop: '28px' }}>
                        Don't have an account?{' '}
                        <Link to="/register" style={{ color: '#a78bfa', fontWeight: 600, textDecoration: 'none' }}>Create one free</Link>
                    </p>
                </motion.div>
            </div>
        </div>
    );
};

export default Login;
