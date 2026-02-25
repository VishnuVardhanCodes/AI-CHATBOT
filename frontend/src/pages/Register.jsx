import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Mail, Lock, User, BrainCircuit, Loader2 } from 'lucide-react';
import { Link, useNavigate } from 'react-router-dom';

const Register = () => {
    const [loading, setLoading] = useState(false);
    const navigate = useNavigate();

    const handleRegister = (e) => {
        e.preventDefault();
        setLoading(true);
        setTimeout(() => {
            setLoading(false);
            navigate('/login');
        }, 1500);
    };

    return (
        <div className="min-h-screen flex items-stretch overflow-hidden bg-[#030303]">
            <div className="hidden lg:flex w-1/2 bg-hero-pattern flex-col items-center justify-center p-12 border-r border-white/5 relative">
                <motion.div initial={{ opacity: 0, scale: 0.8 }} animate={{ opacity: 1, scale: 1 }} className="relative z-10 text-center space-y-8">
                    <div className="w-24 h-24 bg-primary-ext/20 rounded-3xl flex items-center justify-center mx-auto border border-primary-ext/30">
                        <BrainCircuit className="text-primary-ext" size={48} />
                    </div>
                    <h2 className="text-4xl font-bold">Join the Future of <br /><span className="gradient-text">Academic Support</span></h2>
                    <p className="text-gray-400 max-w-sm mx-auto">Create an account to start your journey with transparent AI intelligence.</p>
                </motion.div>
                <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[500px] bg-secondary-ext/10 blur-[120px] rounded-full" />
            </div>

            <div className="w-full lg:w-1/2 flex items-center justify-center p-8 sm:p-12 relative">
                <motion.div initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} className="w-full max-w-md space-y-8">
                    <div className="space-y-2">
                        <h1 className="text-3xl font-bold">Create Account</h1>
                        <p className="text-gray-400">Join thousands of students using XAI Support</p>
                    </div>

                    <form onSubmit={handleRegister} className="space-y-6">
                        <div className="space-y-2">
                            <label className="text-sm font-medium text-gray-300">Full Name</label>
                            <div className="relative group">
                                <User className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-500 group-focus-within:text-primary-ext transition-colors" size={20} />
                                <input type="text" required placeholder="John Doe" className="w-full bg-white/5 border border-white/10 rounded-xl py-4 pl-12 pr-4 focus:ring-2 focus:ring-primary-ext/50 outline-none" />
                            </div>
                        </div>
                        <div className="space-y-2">
                            <label className="text-sm font-medium text-gray-300">Email Address</label>
                            <div className="relative group">
                                <Mail className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-500 group-focus-within:text-primary-ext transition-colors" size={20} />
                                <input type="email" required placeholder="name@university.edu" className="w-full bg-white/5 border border-white/10 rounded-xl py-4 pl-12 pr-4 focus:ring-2 focus:ring-primary-ext/50 outline-none" />
                            </div>
                        </div>
                        <div className="space-y-2">
                            <label className="text-sm font-medium text-gray-300">Password</label>
                            <div className="relative group">
                                <Lock className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-500 group-focus-within:text-primary-ext transition-colors" size={20} />
                                <input type="password" required placeholder="••••••••" className="w-full bg-white/5 border border-white/10 rounded-xl py-4 pl-12 pr-4 focus:ring-2 focus:ring-primary-ext/50 outline-none" />
                            </div>
                        </div>

                        <button type="submit" className="w-full py-4 bg-primary-ext hover:bg-primary-ext/90 rounded-xl font-bold flex items-center justify-center gap-2 transition-all shadow-lg shadow-primary-ext/20">
                            {loading ? <Loader2 className="animate-spin" size={20} /> : "Sign Up"}
                        </button>
                    </form>

                    <p className="text-center text-gray-400">Already have an account? <Link to="/login" className="text-primary-ext font-medium">Sign In</Link></p>
                </motion.div>
            </div>
        </div>
    );
};

export default Register;
