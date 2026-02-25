import React from 'react';
import { Outlet } from 'react-router-dom';
import Sidebar from '../components/Sidebar';
import { motion } from 'framer-motion';

const Dashboard = () => {
    return (
        <div className="min-h-screen bg-[#030303] flex">
            <Sidebar />

            <main className="flex-1 ml-64 p-8 relative">
                {/* Top Header Placeholder */}
                <header className="flex justify-between items-center mb-8">
                    <div>
                        <h1 className="text-2xl font-bold">Welcome Student</h1>
                        <p className="text-gray-500 text-sm">System Status: <span className="text-green-500">Online</span></p>
                    </div>
                    <div className="flex items-center gap-4">
                        <div className="w-10 h-10 rounded-full bg-primary-ext/20 border border-primary-ext/30 flex items-center justify-center text-primary-ext font-bold">
                            JD
                        </div>
                    </div>
                </header>

                {/* Dynamic Route Content */}
                <motion.div
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.4 }}
                >
                    <Outlet />
                </motion.div>

                {/* Background glow effects */}
                <div className="fixed top-0 right-0 w-[600px] h-[600px] bg-primary-ext/5 blur-[150px] pointer-events-none" />
                <div className="fixed bottom-0 left-64 w-[400px] h-[400px] bg-secondary-ext/5 blur-[120px] pointer-events-none" />
            </main>
        </div>
    );
};

export default Dashboard;
