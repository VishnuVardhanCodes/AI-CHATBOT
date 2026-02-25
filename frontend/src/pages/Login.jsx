import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Mail, Lock, Eye, EyeOff, BrainCircuit, Loader2 } from 'lucide-react';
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
        // Simulate JWT integration
        setTimeout(() => {
            setLoading(false);
            navigate('/dashboard');
        }, 1500);
    };

    return (
        <div className="min-h-screen flex items-stretch overflow-hidden bg-[#030303]">
            {/* Left Side: Illustration & Animation */}
            <div className="hidden lg:flex w-1/2 bg-hero-pattern flex-col items-center justify-center p-12 border-r border-white/5 relative">
                <motion.div
                    initial={{ opacity: 0, scale: 0.8 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ duration: 1 }}
                    className="relative z-10 text-center space-y-8"
                >
                    <div className="w-24 h-24 bg-primary-ext/20 rounded-3xl flex items-center justify-center mx-auto border border-primary-ext/30 animate-pulse">
                        <BrainCircuit className="text-primary-ext" size={48} />
                    </div>
                    <div className="space-y-4">
                        <h2 className="text-4xl font-bold leading-tight">
                            Unlock the Power of <br />
                            <span className="gradient-text">Explainable Insight</span>
                        </h2>
                        <p className="text-gray-400 max-w-sm mx-auto text-lg leading-relaxed">
                            Log in to access your intelligent student support assistant and analytics.
                        </p>
                    </div>

                    {/* Floating stats simulation */}
                    <div className="grid grid-cols-2 gap-4 pt-12">
                        {[
                            { label: 'System Confidence', val: '98.4%' },
                            { label: 'Active Learners', val: '12.5k' }
                        ].map((s, i) => (
                            <div key={i} className="glass p-4 rounded-xl border border-white/10 shrink-0">
                                <p className="text-gray-500 text-xs uppercase tracking-widest">{s.label}</p>
                                <p className="text-xl font-bold">{s.val}</p>
                            </div>
                        ))}
                    </div>
                </motion.div>

                {/* Background glow */}
                <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[500px] bg-primary-ext/10 blur-[120px] rounded-full" />
            </div>

            {/* Right Side: Login Form */}
            <div className="w-full lg:w-1/2 flex items-center justify-center p-8 sm:p-12 relative">
                <div className="absolute top-8 right-8 lg:hidden">
                    <div className="flex items-center gap-2">
                        <BrainCircuit className="text-primary-ext" size={24} />
                        <span className="font-bold text-lg tracking-tight">XAI Support</span>
                    </div>
                </div>

                <motion.div
                    initial={{ opacity: 0, x: 20 }}
                    animate={{ opacity: 1, x: 0 }}
                    className="w-full max-w-md space-y-8"
                >
                    <div className="space-y-2">
                        <h1 className="text-3xl font-bold">Welcome back</h1>
                        <p className="text-gray-400">Please enter your credentials to continue</p>
                    </div>

                    <form onSubmit={handleLogin} className="space-y-6">
                        <div className="space-y-2">
                            <label className="text-sm font-medium text-gray-300">Email Address</label>
                            <div className="relative group">
                                <Mail className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-500 group-focus-within:text-primary-ext transition-colors" size={20} />
                                <input
                                    type="email"
                                    required
                                    value={email}
                                    onChange={(e) => setEmail(e.target.value)}
                                    placeholder="name@university.edu"
                                    className="w-full bg-white/5 border border-white/10 rounded-xl py-4 pl-12 pr-4 focus:outline-none focus:ring-2 focus:ring-primary-ext/50 focus:border-primary-ext transition-all placeholder:text-gray-600"
                                />
                            </div>
                        </div>

                        <div className="space-y-2">
                            <label className="text-sm font-medium text-gray-300">Password</label>
                            <div className="relative group">
                                <Lock className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-500 group-focus-within:text-primary-ext transition-colors" size={20} />
                                <input
                                    type={showPassword ? "text" : "password"}
                                    required
                                    value={password}
                                    onChange={(e) => setPassword(e.target.value)}
                                    placeholder="••••••••"
                                    className="w-full bg-white/5 border border-white/10 rounded-xl py-4 pl-12 pr-12 focus:outline-none focus:ring-2 focus:ring-primary-ext/50 focus:border-primary-ext transition-all placeholder:text-gray-600"
                                />
                                <button
                                    type="button"
                                    onClick={() => setShowPassword(!showPassword)}
                                    className="absolute right-4 top-1/2 -translate-y-1/2 text-gray-500 hover:text-white transition-colors"
                                >
                                    {showPassword ? <EyeOff size={20} /> : <Eye size={20} />}
                                </button>
                            </div>
                        </div>

                        <div className="flex items-center justify-between py-2">
                            <label className="flex items-center gap-2 cursor-pointer group">
                                <input type="checkbox" className="w-4 h-4 rounded border-white/10 bg-white/5 text-primary-ext focus:ring-primary-ext/50" />
                                <span className="text-sm text-gray-400 group-hover:text-gray-200 transition-colors">Remember me</span>
                            </label>
                            <Link to="#" className="text-sm text-primary-ext hover:text-primary-ext/80 transition-colors">Forgot password?</Link>
                        </div>

                        <button
                            type="submit"
                            disabled={loading}
                            className="w-full py-4 bg-primary-ext hover:bg-primary-ext/90 disabled:opacity-50 disabled:cursor-not-allowed rounded-xl font-bold flex items-center justify-center gap-2 transition-all transform active:scale-[0.98] shadow-lg shadow-primary-ext/20"
                        >
                            {loading ? (
                                <>
                                    <Loader2 className="animate-spin" size={20} />
                                    Authenticating...
                                </>
                            ) : "Sign In"}
                        </button>
                    </form>

                    <p className="text-center text-gray-400">
                        Don't have an account? {' '}
                        <Link to="/register" className="text-primary-ext hover:text-primary-ext/80 font-medium transition-colors">Create account</Link>
                    </p>
                </motion.div>
            </div>
        </div>
    );
};

export default Login;
