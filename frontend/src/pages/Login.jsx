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
            const res = await axios.post('/api/auth/login', {
                email: email,
                password: password
            });
            localStorage.setItem('username', res.data.username);
            navigate('/dashboard/chat');
        } catch (err) {
            setError('Invalid credentials. Please try again.');
            setLoading(false);
        }
    };

    const orbitDots = [
        { angle: 0, color: '#7c3aed', size: 10 },
        { angle: 90, color: '#4f46e5', size: 8 },
        { angle: 180, color: '#d946ef', size: 9 },
        { angle: 270, color: '#06b6d4', size: 7 }
    ];

    const stats = [
        { val: '98.4%', label: 'AI Accuracy', color: '#7c3aed' },
        { val: '12.5k+', label: 'Students', color: '#4f46e5' },
        { val: '<100ms', label: 'Response', color: '#d946ef' }
    ];

    return (
        <div style={{ minHeight: '100vh', display: 'flex', alignItems: 'stretch', background: '#f8fafc', overflow: 'hidden' }}>

            {/* ── LEFT ILLUSTRATION PANEL ── */}
            <div style={{ display: 'none', flex: 1, flexDirection: 'column', alignItems: 'center', justifyContent: 'center', position: 'relative', background: '#ffffff', borderRight: '1px solid rgba(0,0,0,0.06)', padding: '60px 40px' }}
                className="lg-panel">
                <style>{`.lg-panel { display: flex !important; } @media (max-width: 1023px) { .lg-panel { display: none !important; } }`}</style>

                {/* Gradient orb */}
                <div style={{ position: 'absolute', top: '50%', left: '50%', transform: 'translate(-50%, -50%)', width: '360px', height: '360px', borderRadius: '50%', background: 'radial-gradient(circle, rgba(124,58,237,0.06) 0%, transparent 70%)', pointerEvents: 'none' }} />

                {/* Orbit animation */}
                <div style={{ position: 'relative', width: '160px', height: '160px', marginBottom: '48px' }}>
                    {/* Center icon */}
                    <div style={{ position: 'absolute', inset: 0, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                        <div style={{ width: '80px', height: '80px', borderRadius: '22px', background: 'linear-gradient(135deg, #7c3aed, #6d28d9)', display: 'flex', alignItems: 'center', justifyContent: 'center', boxShadow: '0 8px 32px rgba(124,58,237,0.3)' }}>
                            <BrainCircuit size={36} color="#fff" />
                        </div>
                    </div>
                    {/* Orbit ring */}
                    <div style={{ position: 'absolute', inset: '-8px', borderRadius: '50%', border: '1px dashed rgba(124,58,237,0.15)' }} />
                    {/* Orbiting dots */}
                    {orbitDots.map((dot, i) => (
                        <motion.div
                            key={i}
                            animate={{ rotate: 360 }}
                            transition={{ duration: 4 + i * 0.5, repeat: Infinity, ease: 'linear', delay: i * 0.4 }}
                            style={{ position: 'absolute', inset: '-8px', display: 'flex', alignItems: 'flex-start', justifyContent: 'center' }}
                        >
                            <div style={{ width: `${dot.size}px`, height: `${dot.size}px`, borderRadius: '50%', background: dot.color, boxShadow: `0 0 10px ${dot.color}`, marginTop: '0px', transform: `rotate(${dot.angle}deg) translateY(-${8}px)` }} />
                        </motion.div>
                    ))}
                </div>

                <h2 style={{ fontSize: '28px', fontWeight: 900, color: '#1e293b', textAlign: 'center', marginBottom: '12px', letterSpacing: '-0.5px' }}>
                    Welcome to <span className="gradient-text">XAI Support</span>
                </h2>
                <p style={{ color: '#64748b', textAlign: 'center', fontSize: '14px', lineHeight: 1.7, maxWidth: '280px', marginBottom: '40px' }}>
                    The transparent AI assistant that explains every answer.
                </p>

                {/* Stats */}
                <div style={{ display: 'flex', gap: '16px', flexWrap: 'wrap', justifyContent: 'center', marginBottom: '36px' }}>
                    {stats.map((s, i) => (
                        <div key={i} style={{ textAlign: 'center', padding: '14px 20px', borderRadius: '16px', background: '#f8fafc', border: '1px solid rgba(0,0,0,0.04)', boxShadow: '0 4px 6px -1px rgba(0,0,0,0.02)' }}>
                            <div style={{ fontSize: '22px', fontWeight: 900, color: s.color }}>{s.val}</div>
                            <div style={{ fontSize: '11px', color: '#64748b', fontWeight: 700, marginTop: '3px' }}>{s.label}</div>
                        </div>
                    ))}
                </div>

                {/* Feature pills */}
                <div style={{ display: 'flex', flexWrap: 'wrap', gap: '8px', justifyContent: 'center' }}>
                    {[
                        { icon: <Zap size={11} />, label: 'XAI Powered' },
                        { icon: <BarChart3 size={11} />, label: 'Confidence Scoring' },
                        { icon: <ShieldCheck size={11} />, label: 'Transparent reasoning' }
                    ].map((f, i) => (
                        <span key={i} style={{ padding: '6px 14px', borderRadius: '99px', background: 'rgba(124,58,237,0.05)', border: '1px solid rgba(124,58,237,0.1)', color: '#7c3aed', fontSize: '11px', fontWeight: 700, display: 'flex', alignItems: 'center', gap: '6px' }}>
                            {f.icon} {f.label}
                        </span>
                    ))}
                </div>
            </div>

            {/* ── RIGHT LOGIN FORM PANEL ── */}
            <div style={{ flex: 1, display: 'flex', alignItems: 'center', justifyContent: 'center', padding: '40px 24px', position: 'relative' }}>
                <div style={{ width: '100%', maxWidth: '400px' }}>
                    <div style={{ marginBottom: '40px', textAlign: 'center' }}>
                        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '8px', marginBottom: '16px' }} className="lg-show">
                            <style>{`.lg-show { display: none !important; } @media (max-width: 1023px) { .lg-show { display: flex !important; } }`}</style>
                            <BrainCircuit size={28} color="#7c3aed" />
                            <span style={{ fontSize: '20px', fontWeight: 900, color: '#1e293b', letterSpacing: '-0.5px' }}>XAI Support</span>
                        </div>
                        <h1 style={{ fontSize: '32px', fontWeight: 900, color: '#1e293b', marginBottom: '12px', letterSpacing: '-1px' }}>Login to Account</h1>
                        <p style={{ color: '#64748b', fontSize: '15px' }}>Please enter your credentials to login</p>
                    </div>

                    <form onSubmit={handleLogin} style={{ display: 'flex', flexDirection: 'column', gap: '24px' }}>
                        {error && (
                            <motion.div
                                initial={{ opacity: 0, y: -10 }}
                                animate={{ opacity: 1, y: 0 }}
                                style={{ padding: '14px', borderRadius: '12px', background: '#fef2f2', border: '1px solid #fee2e2', color: '#ef4444', fontSize: '14px', fontWeight: 500, display: 'flex', alignItems: 'center', gap: '10px' }}
                            >
                                <AlertTriangle size={18} />
                                {error}
                            </motion.div>
                        )}

                        <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
                            <label style={{ fontSize: '13px', fontWeight: 700, color: '#1e293b', marginLeft: '4px' }}>Email Address</label>
                            <div style={{ position: 'relative' }}>
                                <Mail size={18} style={{ position: 'absolute', left: '16px', top: '50%', transform: 'translateY(-50%)', color: '#94a3b8' }} />
                                <input
                                    type="email"
                                    required
                                    value={email}
                                    onChange={(e) => setEmail(e.target.value)}
                                    placeholder="name@university.edu"
                                    style={{ width: '100%', padding: '14px 16px 14px 48px', borderRadius: '14px', background: '#ffffff', border: '1px solid rgba(0,0,0,0.08)', color: '#1e293b', fontSize: '15px', outline: 'none', transition: 'all 0.2s' }}
                                    className="input-glow"
                                />
                            </div>
                        </div>

                        <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
                            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginLeft: '4px' }}>
                                <label style={{ fontSize: '13px', fontWeight: 700, color: '#1e293b' }}>Password</label>
                                <a href="#" style={{ fontSize: '12px', color: '#7c3aed', textDecoration: 'none', fontWeight: 700 }}>Forgot?</a>
                            </div>
                            <div style={{ position: 'relative' }}>
                                <Lock size={18} style={{ position: 'absolute', left: '16px', top: '50%', transform: 'translateY(-50%)', color: '#94a3b8' }} />
                                <input
                                    type={showPassword ? "text" : "password"}
                                    required
                                    value={password}
                                    onChange={(e) => setPassword(e.target.value)}
                                    placeholder="••••••••"
                                    style={{ width: '100%', padding: '14px 16px 14px 48px', borderRadius: '14px', background: '#ffffff', border: '1px solid rgba(0,0,0,0.08)', color: '#1e293b', fontSize: '15px', outline: 'none', transition: 'all 0.2s' }}
                                    className="input-glow"
                                />
                                <button
                                    type="button"
                                    onClick={() => setShowPassword(!showPassword)}
                                    style={{ position: 'absolute', right: '16px', top: '50%', transform: 'translateY(-50%)', background: 'none', border: 'none', color: '#94a3b8', cursor: 'pointer' }}
                                >
                                    {showPassword ? <EyeOff size={18} /> : <Eye size={18} />}
                                </button>
                            </div>
                        </div>

                        <button
                            type="submit"
                            disabled={loading}
                            style={{ width: '100%', padding: '16px', borderRadius: '14px', background: 'linear-gradient(135deg, #7c3aed, #6d28d9)', border: 'none', color: '#fff', fontSize: '15px', fontWeight: 700, cursor: loading ? 'not-allowed' : 'pointer', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '10px', marginTop: '10px', boxShadow: '0 8px 24px rgba(124,58,237,0.25)', transition: 'all 0.2s' }}
                        >
                            {loading ? (
                                <div style={{ width: '20px', height: '20px', border: '2px solid rgba(255,255,255,0.3)', borderTopColor: '#fff', borderRadius: '50%', animation: 'spin 0.8s linear infinite' }} />
                            ) : (
                                <>Sign In <ArrowRight size={18} /></>
                            )}
                        </button>
                    </form>

                    <div style={{ marginTop: '32px', textAlign: 'center', color: '#64748b', fontSize: '14px' }}>
                        Don't have an account? <Link to="/register" style={{ color: '#7c3aed', fontWeight: 700, textDecoration: 'none' }}>Register Now</Link>
                    </div>

                    <div style={{ marginTop: '60px', display: 'flex', alignItems: 'center', gap: '12px', justifyContent: 'center', opacity: 0.8 }}>
                        <div style={{ fontSize: '11px', fontWeight: 700, color: '#94a3b8', textTransform: 'uppercase', letterSpacing: '1px' }}>Academic Trust Partner</div>
                        <div style={{ height: '1px', flex: 1, background: 'rgba(0,0,0,0.06)' }} />
                        <Sparkles size={14} color="#7c3aed" />
                    </div>
                </div>
            </div>

            <style>{`
                @keyframes spin { from { transform: rotate(0deg); } to { transform: rotate(360deg); } }
            `}</style>
        </div>
    );
};

export default Login;
