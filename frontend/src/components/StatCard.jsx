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
    glow = 'rgba(139,92,246,0.3)'
}) => {
    // Parse the Tailwind gradient into CSS inline-compatible
    const gradientMap = {
        'from-violet-600 to-indigo-700': 'linear-gradient(135deg, #7c3aed, #4338ca)',
        'from-fuchsia-600 to-purple-700': 'linear-gradient(135deg, #c026d3, #7e22ce)',
        'from-cyan-500 to-blue-700': 'linear-gradient(135deg, #06b6d4, #1d4ed8)',
        'from-emerald-500 to-teal-700': 'linear-gradient(135deg, #10b981, #0f766e)',
        'from-orange-500 to-amber-500': 'linear-gradient(135deg, #f97316, #f59e0b)'
    };
    const bgGradient = gradientMap[gradient] || `linear-gradient(135deg, #8b5cf6, #6d28d9)`;

    return (
        <motion.div
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            whileHover={{ y: -5 }}
            transition={{ duration: 0.25 }}
            className="stat-card"
            style={{ padding: '24px', borderRadius: '18px', cursor: 'default' }}
        >
            {/* Background icon glow */}
            <div style={{ position: 'absolute', bottom: '-24px', right: '-24px', width: '100px', height: '100px', borderRadius: '50%', background: glow, filter: 'blur(24px)', opacity: 0.25, pointerEvents: 'none', transition: 'opacity 0.3s' }} />

            <div style={{ position: 'relative', zIndex: 1 }}>
                {/* Icon + Trend */}
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: '20px' }}>
                    <div style={{ width: '44px', height: '44px', borderRadius: '13px', background: bgGradient, display: 'flex', alignItems: 'center', justifyContent: 'center', color: '#fff', boxShadow: `0 8px 20px ${glow}`, transition: 'transform 0.25s' }}
                        onMouseOver={e => e.currentTarget.style.transform = 'scale(1.1)'}
                        onMouseOut={e => e.currentTarget.style.transform = 'scale(1)'}
                    >
                        {icon}
                    </div>
                    {trend && (
                        <div style={{ display: 'flex', alignItems: 'center', gap: '4px', padding: '5px 10px', borderRadius: '99px', fontSize: '11px', fontWeight: 700, ...(trendUp ? { background: 'rgba(16,185,129,0.12)', color: '#34d399', border: '1px solid rgba(16,185,129,0.22)' } : { background: 'rgba(239,68,68,0.12)', color: '#f87171', border: '1px solid rgba(239,68,68,0.22)' }) }}>
                            {trendUp ? <TrendingUp size={11} /> : <TrendingDown size={11} />}
                            {trend}
                        </div>
                    )}
                </div>

                {/* Value */}
                <p style={{ fontSize: '11px', fontWeight: 700, color: '#4b5563', textTransform: 'uppercase', letterSpacing: '2px', margin: '0 0 8px' }}>{label}</p>
                <p style={{ fontSize: '30px', fontWeight: 900, color: '#fff', margin: 0, letterSpacing: '-0.5px' }}>{value}</p>
            </div>
        </motion.div>
    );
};

export default StatCard;
