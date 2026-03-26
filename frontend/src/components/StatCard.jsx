import React from 'react';
import { motion } from 'framer-motion';
import { TrendingUp, TrendingDown } from 'lucide-react';

const StatCard = ({
    icon,
    label,
    value,
    trend,
    trendUp,
    gradient = 'from-violet-600 to-indigo-700',
    glow = 'rgba(124,58,237,0.2)'
}) => {
    // Parse the Tailwind gradient into CSS inline-compatible
    const gradientMap = {
        'from-violet-600 to-indigo-700': 'linear-gradient(135deg, #7c3aed, #4338ca)',
        'from-fuchsia-600 to-purple-700': 'linear-gradient(135deg, #c026d3, #7e22ce)',
        'from-cyan-500 to-blue-700': 'linear-gradient(135deg, #06b6d4, #1d4ed8)',
        'from-emerald-500 to-teal-700': 'linear-gradient(135deg, #10b981, #0f766e)',
        'from-orange-500 to-amber-500': 'linear-gradient(135deg, #f97316, #f59e0b)'
    };
    const bgGradient = gradientMap[gradient] || `linear-gradient(135deg, #7c3aed, #6d28d9)`;

    return (
        <motion.div
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            whileHover={{ y: -5 }}
            transition={{ duration: 0.25 }}
            className="stat-card"
            style={{ padding: '24px', borderRadius: '24px', cursor: 'default', background: '#ffffff', border: '1px solid rgba(0,0,0,0.06)', boxShadow: '0 4px 6px -1px rgba(0,0,0,0.01)' }}
        >
            <div style={{ position: 'relative', zIndex: 1 }}>
                {/* Icon + Trend */}
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: '20px' }}>
                    <div style={{ width: '48px', height: '48px', borderRadius: '14px', background: bgGradient, display: 'flex', alignItems: 'center', justifyContent: 'center', color: '#fff', boxShadow: `0 8px 16px rgba(124,58,237,0.2)` }}>
                        {icon}
                    </div>
                    {trend && (
                        <div style={{ display: 'flex', alignItems: 'center', gap: '4px', padding: '6px 12px', borderRadius: '99px', fontSize: '12px', fontWeight: 700, ...(trendUp ? { background: '#f0fdf4', color: '#10b981', border: '1px solid #dcfce7' } : { background: '#fef2f2', color: '#ef4444', border: '1px solid #fee2e2' }) }}>
                            {trendUp ? <TrendingUp size={12} /> : <TrendingDown size={12} />}
                            {trend}
                        </div>
                    )}
                </div>

                {/* Value */}
                <p style={{ fontSize: '11px', fontWeight: 800, color: '#94a3b8', textTransform: 'uppercase', letterSpacing: '1.5px', margin: '0 0 6px' }}>{label}</p>
                <p style={{ fontSize: '32px', fontWeight: 900, color: '#1e293b', margin: 0, letterSpacing: '-1px' }}>{value}</p>
            </div>
        </motion.div>
    );
};

export default StatCard;
