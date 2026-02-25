import React from 'react';
import { Outlet } from 'react-router-dom';
import Sidebar from '../components/Sidebar';
import { motion } from 'framer-motion';
import { Bell, Search } from 'lucide-react';

const Dashboard = () => {
    return (
        <div className="min-h-screen flex" style={{ background: 'linear-gradient(135deg, #050507 0%, #080512 100%)' }}>
            <Sidebar />

            <main className="flex-1 ml-64 relative flex flex-col min-h-screen">
                {/* ─── Top Header ─── */}
                <header className="sticky top-0 z-40 flex justify-between items-center px-8 py-4 border-b border-white/[0.06]"
                    style={{ background: 'rgba(5,5,7,0.85)', backdropFilter: 'blur(20px)' }}
                >
                    {/* Search */}
                    <div className="relative group">
                        <Search size={16} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-gray-600 group-focus-within:text-violet-400 transition-colors" />
                        <input
                            placeholder="Search anything..."
                            className="bg-white/[0.04] border border-white/[0.07] rounded-xl py-2.5 pl-9 pr-4 text-sm text-gray-300 placeholder:text-gray-600
                                       focus:outline-none focus:border-violet-500/50 focus:bg-white/[0.06] transition-all w-64"
                        />
                    </div>

                    {/* Right side */}
                    <div className="flex items-center gap-4">
                        {/* Status pill */}
                        <div className="hidden sm:flex items-center gap-2 px-3 py-1.5 rounded-full glass border border-green-500/20 text-xs">
                            <span className="w-1.5 h-1.5 rounded-full bg-green-400 animate-pulse" />
                            <span className="text-green-400 font-semibold">System Online</span>
                        </div>

                        {/* Notifications */}
                        <button className="relative w-9 h-9 glass rounded-xl flex items-center justify-center text-gray-400 hover:text-violet-400 hover:bg-violet-500/10 transition-all border border-white/10">
                            <Bell size={17} />
                            <span className="absolute top-1.5 right-1.5 w-2 h-2 rounded-full bg-violet-500 border border-[#050507]" />
                        </button>

                        {/* User Avatar */}
                        <div className="flex items-center gap-2.5 cursor-pointer group">
                            <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-violet-600 to-indigo-700 flex items-center justify-center text-white font-bold text-sm shadow-lg shadow-violet-500/20">
                                JD
                            </div>
                            <div className="hidden md:block">
                                <p className="text-sm font-semibold text-gray-200 leading-none">John Doe</p>
                                <p className="text-[10px] text-gray-500 mt-0.5">Student</p>
                            </div>
                        </div>
                    </div>
                </header>

                {/* ─── Content Area ─── */}
                <div className="flex-1 p-8 relative overflow-auto">
                    {/* Ambient glows */}
                    <div className="fixed top-0 right-0 w-[700px] h-[700px] bg-violet-600/4 blur-[200px] rounded-full pointer-events-none" />
                    <div className="fixed bottom-0 left-64 w-[500px] h-[500px] bg-indigo-600/4 blur-[180px] rounded-full pointer-events-none" />
                    <div className="fixed top-1/2 right-1/4 w-[300px] h-[300px] bg-cyan-600/3 blur-[150px] rounded-full pointer-events-none" />

                    <motion.div
                        initial={{ opacity: 0, y: 12 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.5, ease: [0.4, 0, 0.2, 1] }}
                        className="relative z-10"
                    >
                        <Outlet />
                    </motion.div>
                </div>
            </main>
        </div>
    );
};

export default Dashboard;
