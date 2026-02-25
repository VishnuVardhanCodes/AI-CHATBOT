import React from 'react';
import { motion } from 'framer-motion';
import { TrendingUp, TrendingDown } from 'lucide-react';

const StatCard = ({ icon, label, value, trend, trendUp, gradient = 'from-violet-600 to-indigo-600', glow = 'rgba(139,92,246,0.3)' }) => {
    return (
        <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            whileHover={{ y: -4, transition: { duration: 0.2 } }}
            className="stat-card p-6 rounded-2xl relative overflow-hidden group cursor-default"
        >
            {/* Top left shine */}
            <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-white/20 to-transparent" />

            {/* Background glow */}
            <div
                className="absolute -bottom-8 -right-8 w-32 h-32 rounded-full blur-2xl opacity-20 group-hover:opacity-40 transition-opacity"
                style={{ background: glow }}
            />

            <div className="relative z-10">
                {/* Icon + trend */}
                <div className="flex justify-between items-start mb-5">
                    <div
                        className={`w-11 h-11 rounded-xl bg-gradient-to-br ${gradient} flex items-center justify-center text-white shadow-lg group-hover:scale-110 transition-transform duration-300`}
                        style={{ boxShadow: `0 8px 20px ${glow}` }}
                    >
                        {icon}
                    </div>
                    {trend && (
                        <div className={`flex items-center gap-1 text-xs font-bold px-2.5 py-1.5 rounded-full ${trendUp
                                ? 'bg-emerald-500/15 text-emerald-400 border border-emerald-500/20'
                                : 'bg-red-500/15 text-red-400 border border-red-500/20'
                            }`}>
                            {trendUp ? <TrendingUp size={11} /> : <TrendingDown size={11} />}
                            {trend}
                        </div>
                    )}
                </div>

                {/* Value */}
                <div>
                    <p className="text-gray-500 text-xs font-semibold uppercase tracking-widest mb-1.5">{label}</p>
                    <p className="text-3xl font-black text-white tracking-tight">{value}</p>
                </div>
            </div>
        </motion.div>
    );
};

export default StatCard;
