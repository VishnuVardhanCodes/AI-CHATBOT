import React from 'react';
import { motion } from 'framer-motion';

const StatCard = ({ icon, label, value, trend, trendUp }) => {
    return (
        <motion.div
            whileHover={{ scale: 1.02 }}
            className="p-6 glass rounded-2xl border border-white/5 relative overflow-hidden group"
        >
            <div className="flex justify-between items-start mb-4">
                <div className="p-3 bg-white/5 rounded-xl text-primary-ext group-hover:scale-110 transition-transform">
                    {icon}
                </div>
                {trend && (
                    <span className={`text-xs font-medium px-2 py-1 rounded-full ${trendUp ? 'bg-green-500/10 text-green-500' : 'bg-red-500/10 text-red-500'}`}>
                        {trend}
                    </span>
                )}
            </div>
            <div>
                <p className="text-gray-500 text-sm font-medium mb-1">{label}</p>
                <p className="text-3xl font-bold tracking-tight">{value}</p>
            </div>

            {/* Decorative gradient */}
            <div className="absolute -bottom-10 -right-10 w-24 h-24 bg-primary-ext/5 blur-2xl rounded-full" />
        </motion.div>
    );
};

export default StatCard;
