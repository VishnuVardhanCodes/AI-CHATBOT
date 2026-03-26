import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Mail, Lock, Eye, EyeOff, BrainCircuit, ArrowRight, User, ShieldCheck, Sparkles, Loader2, AlertTriangle } from 'lucide-react';
import { Link, useNavigate } from 'react-router-dom';

const Register = () => {
    const [fullName, setFullName] = useState('');
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [showPassword, setShowPassword] = useState(false);
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState('');
    const navigate = useNavigate();

    const handleRegister = async (e) => {
        e.preventDefault();
        setLoading(true);
        setError('');
        
        try {
            const response = await fetch('/api/auth/register', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({
                    username: fullName, 
                    email: email,
                    password: password
                }),
            });

            const data = await response.json();

            if (response.ok) {
                navigate('/login');
            } else {
                setError(data.detail || 'Registration failed');
            }
        } catch (err) {
            setError('Connection error. Is the backend running?');
        } finally {
            setLoading(false);
        }
    };

    return (
        <div style={{ minHeight: '100vh', display: 'flex', alignItems: 'stretch', background: '#f8fafc', overflow: 'hidden' }}>

            {/* ── LEFT ILLUSTRATION PANEL ── */}
            <div style={{ display: 'none', flex: 1, flexDirection: 'column', alignItems: 'center', justifyContent: 'center', position: 'relative', background: '#ffffff', borderRight: '1px solid rgba(0,0,0,0.06)', padding: '60px 40px' }}
                className="lg-panel">
                <style>{`.lg-panel { display: flex !important; } @media (max-width: 1023px) { .lg-panel { display: none !important; } }`}</style>

                {/* Gradient orb */}
                <div style={{ position: 'absolute', top: '50%', left: '50%', transform: 'translate(-50%, -50%)', width: '360px', height: '360px', borderRadius: '50%', background: 'radial-gradient(circle, rgba(124,58,237,0.06) 0%, transparent 70%)', pointerEvents: 'none' }} />

                <div style={{ position: 'relative', width: '160px', height: '160px', marginBottom: '48px' }}>
                    <div style={{ position: 'absolute', inset: 0, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                        <div style={{ width: '80px', height: '80px', borderRadius: '22px', background: 'linear-gradient(135deg, #d946ef, #8b5cf6)', display: 'flex', alignItems: 'center', justifyContent: 'center', boxShadow: '0 8px 32px rgba(217,70,239,0.3)' }}>
                            <BrainCircuit size={36} color="#fff" />
                        </div>
                    </div>
                </div>

                <h2 style={{ fontSize: '28px', fontWeight: 900, color: '#1e293b', textAlign: 'center', marginBottom: '12px', letterSpacing: '-0.5px' }}>
                    Join <span className="gradient-text">XAI Support</span>
                </h2>
                <p style={{ color: '#64748b', textAlign: 'center', fontSize: '14px', lineHeight: 1.7, maxWidth: '280px', marginBottom: '40px' }}>
                    Create an account to start your journey with transparent AI intelligence.
                </p>

                <div style={{ display: 'flex', flexWrap: 'wrap', gap: '8px', justifyContent: 'center' }}>
                    {[
                        { icon: <ShieldCheck size={11} />, label: 'Verified Access' },
                        { icon: <Sparkles size={11} />, label: 'XAI Assistant' }
                    ].map((p, i) => (
                        <div key={i} style={{ display: 'flex', alignItems: 'center', gap: '5px', padding: '6px 14px', borderRadius: '99px', background: 'rgba(217,70,239,0.05)', border: '1px solid rgba(217,70,239,0.1)', color: '#d946ef', fontSize: '11px', fontWeight: 700 }}>
                            {p.icon} {p.label}
                        </div>
                    ))}
                </div>
            </div>

            {/* ── RIGHT FORM PANEL ── */}
            <div style={{ flex: 1, display: 'flex', alignItems: 'center', justifyContent: 'center', padding: '40px 24px', position: 'relative' }}>
                <div style={{ position: 'absolute', bottom: '5%', left: '10%', width: '300px', height: '300px', borderRadius: '50%', background: 'radial-gradient(circle, rgba(124,58,237,0.05) 0%, transparent 70%)', pointerEvents: 'none' }} />

                <motion.div
                    initial={{ opacity: 0, y: 24 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.6 }}
                    style={{ width: '100%', maxWidth: '440px', position: 'relative', zIndex: 1 }}
                >
                    <div style={{ marginBottom: '36px' }}>
                        <h1 style={{ fontSize: '32px', fontWeight: 900, color: '#1e293b', margin: '0 0 8px', letterSpacing: '-1px' }}>Create Account</h1>
                        <p style={{ color: '#64748b', fontSize: '15px', margin: 0 }}>Join thousands of students using XAI Support</p>
                    </div>

                    {error && (
                        <div style={{ marginBottom: '20px', padding: '14px', borderRadius: '12px', background: '#fef2f2', border: '1px solid #fee2e2', color: '#ef4444', fontSize: '14px', fontWeight: 500, display: 'flex', alignItems: 'center', gap: '10px' }}>
                            <AlertTriangle size={18} />
                            {error}
                        </div>
                    )}

                    <form onSubmit={handleRegister} style={{ display: 'flex', flexDirection: 'column', gap: '24px' }}>
                        <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
                            <label style={{ fontSize: '13px', fontWeight: 700, color: '#1e293b', marginLeft: '4px' }}>Full Name</label>
                            <div style={{ position: 'relative' }}>
                                <User size={18} style={{ position: 'absolute', left: '16px', top: '50%', transform: 'translateY(-50%)', color: '#94a3b8' }} />
                                <input
                                    required
                                    value={fullName}
                                    onChange={(e) => setFullName(e.target.value)}
                                    placeholder="Vivek Goud"
                                    style={{ width: '100%', padding: '14px 16px 14px 48px', borderRadius: '14px', background: '#ffffff', border: '1px solid rgba(0,0,0,0.08)', color: '#1e293b', fontSize: '15px', outline: 'none', transition: 'all 0.2s' }}
                                    className="input-glow"
                                />
                            </div>
                        </div>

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
                                    style={{ width: '100%', padding: '14px 16px 14px 48px', borderRadius: '14px', background: '#ffffff', border: '1px solid rgba(0,0,0,0.08)', color: '#1e293b', fontSize: '15px', outline: 'none', transition: 'all 0.23s' }}
                                    className="input-glow"
                                />
                            </div>
                        </div>

                        <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
                            <label style={{ fontSize: '13px', fontWeight: 700, color: '#1e293b', marginLeft: '4px' }}>Password</label>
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
                            {loading ? <Loader2 size={20} className="animate-spin" /> : <>Create Account <ArrowRight size={18} /></>}
                        </button>
                    </form>

                    <div style={{ marginTop: '32px', textAlign: 'center', color: '#64748b', fontSize: '14px' }}>
                        Already have an account? <Link to="/login" style={{ color: '#7c3aed', fontWeight: 700, textDecoration: 'none' }}>Login instead</Link>
                    </div>
                </motion.div>
            </div>
        </div>
    );
};

export default Register;
