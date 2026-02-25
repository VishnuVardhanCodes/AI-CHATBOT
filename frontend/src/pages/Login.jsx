import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Mail, Lock, Eye, EyeOff, BrainCircuit, Loader2, Sparkles, ArrowRight, Shield, Zap } from 'lucide-react';
import { Link, useNavigate } from 'react-router-dom';

const Login = () => {
    const [showPassword, setShowPassword] = useState(false);
    const [loading, setLoading] = useState(false);
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const navigate = useNavigate();

    const handleLogin = (e) => {
        e.preventDefault();
        setLoading(true);
        setTimeout(() => {
            setLoading(false);
            navigate('/dashboard');
        }, 1500);
    };

    return (
        <div className="min-h-screen flex overflow-hidden bg-[#050507]">

            {/* ─── LEFT PANEL ─── */}
            <div className="hidden lg:flex w-1/2 flex-col items-center justify-center p-16 relative overflow-hidden">
                {/* Gradient background */}
                <div className="absolute inset-0 bg-gradient-to-br from-violet-900/25 via-[#050507] to-indigo-900/20" />
                <div className="absolute inset-0 bg-grid opacity-30" />

                {/* Ambient orbs */}
                <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-violet-600/15 blur-[120px] rounded-full" />
                <div className="absolute bottom-1/4 right-1/4 w-64 h-64 bg-indigo-600/10 blur-[100px] rounded-full" />

                <motion.div
                    initial={{ opacity: 0, scale: 0.85 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ duration: 1.2, ease: [0.4, 0, 0.2, 1] }}
                    className="relative z-10 text-center space-y-10 max-w-md"
                >
                    {/* Icon */}
                    <div className="relative mx-auto w-28 h-28">
                        <div className="w-28 h-28 rounded-3xl bg-gradient-to-br from-violet-600 to-indigo-700 flex items-center justify-center mx-auto shadow-2xl shadow-violet-500/40 animate-glow-pulse">
                            <BrainCircuit className="text-white" size={52} />
                        </div>
                        {/* Orbiting dots */}
                        {[0, 90, 180, 270].map((deg, i) => (
                            <div
                                key={i}
                                className="absolute top-1/2 left-1/2 w-2.5 h-2.5 rounded-full bg-violet-400"
                                style={{
                                    transform: `rotate(${deg}deg) translateX(56px)`,
                                    opacity: 0.6 + i * 0.1,
                                    boxShadow: '0 0 8px rgba(139,92,246,0.8)',
                                    animation: `orbit ${3 + i * 0.5}s linear infinite`,
                                }}
                            />
                        ))}
                    </div>

                    <div className="space-y-4">
                        <h2 className="text-4xl font-black leading-tight">
                            Unlock the Power of<br />
                            <span className="gradient-text">Explainable Insight</span>
                        </h2>
                        <p className="text-gray-400 text-base leading-relaxed max-w-sm mx-auto">
                            Sign in to access your intelligent student support assistant, analytics, and AI explainability tools.
                        </p>
                    </div>

                    {/* Stats */}
                    <div className="grid grid-cols-2 gap-4">
                        {[
                            { icon: <Shield size={18} />, label: 'System Confidence', val: '98.4%', color: 'text-violet-400' },
                            { icon: <Zap size={18} />, label: 'Active Learners', val: '12.5k', color: 'text-indigo-400' }
                        ].map((s, i) => (
                            <div key={i} className="glass-2 p-4 rounded-2xl border border-white/10 text-left">
                                <div className={`${s.color} mb-2`}>{s.icon}</div>
                                <p className="text-gray-500 text-[10px] uppercase tracking-widest mb-1">{s.label}</p>
                                <p className="text-2xl font-black gradient-text">{s.val}</p>
                            </div>
                        ))}
                    </div>

                    {/* Feature pills */}
                    <div className="flex flex-wrap gap-2 justify-center">
                        {['XAI Powered', 'Confidence Scoring', 'Secure JWT', 'GDPR Ready'].map(tag => (
                            <span key={tag} className="px-3 py-1 rounded-full glass text-xs text-gray-400 border border-white/10">
                                {tag}
                            </span>
                        ))}
                    </div>
                </motion.div>
            </div>

            {/* ─── RIGHT PANEL (FORM) ─── */}
            <div className="w-full lg:w-1/2 flex items-center justify-center p-8 sm:p-12 relative">
                <div className="absolute inset-0 bg-grid opacity-10" />

                {/* Mobile logo */}
                <div className="absolute top-8 left-8 lg:hidden flex items-center gap-2">
                    <div className="w-8 h-8 rounded-xl icon-gradient flex items-center justify-center">
                        <BrainCircuit className="text-violet-400" size={18} />
                    </div>
                    <span className="font-bold"><span className="gradient-text">XAI</span> Support</span>
                </div>

                <motion.div
                    initial={{ opacity: 0, x: 30 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ duration: 0.8, ease: [0.4, 0, 0.2, 1] }}
                    className="w-full max-w-md space-y-8 relative z-10"
                >
                    {/* Form header */}
                    <div className="space-y-2">
                        <div className="flex items-center gap-2 text-violet-400 text-sm font-semibold uppercase tracking-widest mb-1">
                            <Sparkles size={14} /> Welcome Back
                        </div>
                        <h1 className="text-4xl font-black">Sign In</h1>
                        <p className="text-gray-400">Enter your credentials to continue your journey</p>
                    </div>

                    <form onSubmit={handleLogin} className="space-y-5">
                        {/* Email */}
                        <div className="space-y-2">
                            <label className="text-sm font-semibold text-gray-300">Email Address</label>
                            <div className="relative group">
                                <Mail
                                    className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-500 group-focus-within:text-violet-400 transition-colors duration-300"
                                    size={18}
                                />
                                <input
                                    type="email"
                                    required
                                    value={email}
                                    onChange={(e) => setEmail(e.target.value)}
                                    placeholder="name@university.edu"
                                    className="w-full bg-white/[0.04] border border-white/10 rounded-xl py-4 pl-12 pr-4
                                               focus:outline-none input-glow focus:bg-white/[0.06]
                                               transition-all duration-300 text-sm placeholder:text-gray-600
                                               hover:border-white/20"
                                />
                            </div>
                        </div>

                        {/* Password */}
                        <div className="space-y-2">
                            <label className="text-sm font-semibold text-gray-300">Password</label>
                            <div className="relative group">
                                <Lock
                                    className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-500 group-focus-within:text-violet-400 transition-colors duration-300"
                                    size={18}
                                />
                                <input
                                    type={showPassword ? "text" : "password"}
                                    required
                                    value={password}
                                    onChange={(e) => setPassword(e.target.value)}
                                    placeholder="••••••••"
                                    className="w-full bg-white/[0.04] border border-white/10 rounded-xl py-4 pl-12 pr-12
                                               focus:outline-none input-glow focus:bg-white/[0.06]
                                               transition-all duration-300 text-sm placeholder:text-gray-600
                                               hover:border-white/20"
                                />
                                <button
                                    type="button"
                                    onClick={() => setShowPassword(!showPassword)}
                                    className="absolute right-4 top-1/2 -translate-y-1/2 text-gray-500 hover:text-violet-400 transition-colors"
                                >
                                    {showPassword ? <EyeOff size={18} /> : <Eye size={18} />}
                                </button>
                            </div>
                        </div>

                        {/* Checkbox & Forgot */}
                        <div className="flex items-center justify-between">
                            <label className="flex items-center gap-2.5 cursor-pointer group">
                                <div className="relative">
                                    <input type="checkbox" className="sr-only peer" />
                                    <div className="w-4 h-4 rounded border border-white/20 bg-white/5 peer-checked:bg-violet-600 peer-checked:border-violet-600 transition-all" />
                                </div>
                                <span className="text-xs text-gray-400 group-hover:text-gray-200 transition-colors">Keep me signed in</span>
                            </label>
                            <Link to="#" className="text-xs text-violet-400 hover:text-violet-300 transition-colors font-medium">
                                Forgot password?
                            </Link>
                        </div>

                        {/* Submit button */}
                        <button
                            type="submit"
                            disabled={loading}
                            className="btn-primary w-full py-4 rounded-2xl font-bold text-base flex items-center justify-center gap-2.5 disabled:opacity-60 disabled:cursor-not-allowed shadow-2xl shadow-violet-500/30 mt-2"
                        >
                            {loading ? (
                                <>
                                    <Loader2 className="animate-spin" size={20} />
                                    Authenticating...
                                </>
                            ) : (
                                <>
                                    Sign In <ArrowRight size={18} />
                                </>
                            )}
                        </button>
                    </form>

                    <p className="text-center text-gray-500 text-sm">
                        Don't have an account?{' '}
                        <Link to="/register" className="text-violet-400 hover:text-violet-300 font-semibold transition-colors">
                            Create account
                        </Link>
                    </p>

                    {/* Divider + OAuth hint */}
                    <div className="pt-2 text-center">
                        <div className="flex items-center gap-3">
                            <div className="flex-1 h-px bg-white/10" />
                            <span className="text-gray-600 text-xs">or continue with</span>
                            <div className="flex-1 h-px bg-white/10" />
                        </div>
                        <div className="flex gap-3 mt-4">
                            {['Google', 'Microsoft'].map(p => (
                                <button
                                    key={p}
                                    className="flex-1 py-3 glass rounded-xl text-sm font-medium text-gray-400 hover:text-white hover:bg-white/10 transition-all border border-white/10 hover:border-violet-500/30"
                                >
                                    {p}
                                </button>
                            ))}
                        </div>
                    </div>
                </motion.div>
            </div>
        </div>
    );
};

export default Login;
