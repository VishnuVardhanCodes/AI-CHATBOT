import React, { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import {
    PieChart, Pie, Cell,
    BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer,
    AreaChart, Area
} from 'recharts';
import {
    Users,
    MessageSquare,
    TrendingUp,
    AlertCircle,
    BrainCircuit,
    BarChart3,
    Sparkles,
    Activity
} from 'lucide-react';
import StatCard from '../components/StatCard';

const Analytics = () => {
    const [stats] = useState({
        total_queries: 1254,
        avg_confidence: 0.88,
        intent_distribution: [
            { name: 'Exam Schedule', value: 400 },
            { name: 'Admissions', value: 300 },
            { name: 'Fees', value: 300 },
            { name: 'General', value: 254 }
        ],
        daily_queries: [
            { day: 'Mon', queries: 45 },
            { day: 'Tue', queries: 52 },
            { day: 'Wed', queries: 48 },
            { day: 'Thu', queries: 61 },
            { day: 'Fri', queries: 55 },
            { day: 'Sat', queries: 32 },
            { day: 'Sun', queries: 28 }
        ]
    });

    const COLORS = ['#8b5cf6', '#6366f1', '#d946ef', '#06b6d4'];

    const customTooltipStyle = {
        backgroundColor: '#0a0812',
        border: '1px solid rgba(139,92,246,0.2)',
        borderRadius: '12px',
        color: '#fff',
        fontSize: '12px',
        boxShadow: '0 8px 32px rgba(0,0,0,0.4)'
    };

    return (
        <div className="space-y-8 pb-12">
            {/* Page Title */}
            <div className="flex items-center justify-between">
                <div>
                    <div className="flex items-center gap-2 text-violet-400 text-xs font-semibold uppercase tracking-widest mb-1">
                        <Activity size={12} /> Analytics
                    </div>
                    <h1 className="text-2xl font-black text-white">System Intelligence</h1>
                    <p className="text-gray-500 text-sm">Real-time insights into AI performance and student interactions</p>
                </div>
                <div className="flex items-center gap-2 px-4 py-2 rounded-xl glass border border-violet-500/20 text-xs">
                    <Sparkles size={12} className="text-violet-400" />
                    <span className="text-violet-300 font-medium">Live Dashboard</span>
                </div>
            </div>

            {/* Stats Grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-5">
                <StatCard
                    icon={<MessageSquare size={20} />}
                    label="Total Queries"
                    value={stats.total_queries.toLocaleString()}
                    trend="+12%"
                    trendUp={true}
                    gradient="from-violet-600 to-indigo-600"
                    glow="rgba(139,92,246,0.3)"
                />
                <StatCard
                    icon={<BrainCircuit size={20} />}
                    label="Avg Confidence"
                    value={`${(stats.avg_confidence * 100).toFixed(1)}%`}
                    trend="+2.4%"
                    trendUp={true}
                    gradient="from-fuchsia-600 to-purple-600"
                    glow="rgba(217,70,239,0.3)"
                />
                <StatCard
                    icon={<Users size={20} />}
                    label="Active Students"
                    value="482"
                    trend="+5%"
                    trendUp={true}
                    gradient="from-cyan-600 to-blue-600"
                    glow="rgba(6,182,212,0.3)"
                />
                <StatCard
                    icon={<AlertCircle size={20} />}
                    label="Low Conf. Alerts"
                    value="24"
                    trend="-8%"
                    trendUp={false}
                    gradient="from-emerald-600 to-teal-600"
                    glow="rgba(16,185,129,0.3)"
                />
            </div>

            {/* Charts Row */}
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-5">
                {/* Intent Distribution */}
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.1 }}
                    className="p-7 rounded-3xl border border-white/[0.07] space-y-5"
                    style={{ background: 'linear-gradient(135deg, rgba(255,255,255,0.04) 0%, rgba(255,255,255,0.01) 100%)' }}
                >
                    <div className="flex items-center gap-3">
                        <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-violet-600 to-indigo-600 flex items-center justify-center">
                            <BarChart3 size={16} className="text-white" />
                        </div>
                        <div>
                            <h3 className="font-bold text-sm text-white">Intent Distribution</h3>
                            <p className="text-[10px] text-gray-500">How students use the chatbot</p>
                        </div>
                    </div>

                    <div className="h-[280px] w-full">
                        <ResponsiveContainer width="100%" height="100%">
                            <PieChart>
                                <defs>
                                    {COLORS.map((c, i) => (
                                        <filter key={i} id={`glow-${i}`}>
                                            <feDropShadow dx="0" dy="0" stdDeviation="4" floodColor={c} floodOpacity="0.6" />
                                        </filter>
                                    ))}
                                </defs>
                                <Pie
                                    data={stats.intent_distribution}
                                    cx="50%"
                                    cy="50%"
                                    innerRadius={65}
                                    outerRadius={105}
                                    paddingAngle={4}
                                    dataKey="value"
                                    strokeWidth={0}
                                >
                                    {stats.intent_distribution.map((entry, index) => (
                                        <Cell
                                            key={`cell-${index}`}
                                            fill={COLORS[index % COLORS.length]}
                                            filter={`url(#glow-${index})`}
                                            style={{ cursor: 'pointer' }}
                                        />
                                    ))}
                                </Pie>
                                <Tooltip contentStyle={customTooltipStyle} itemStyle={{ color: '#fff' }} />
                            </PieChart>
                        </ResponsiveContainer>
                    </div>

                    <div className="grid grid-cols-2 gap-3">
                        {stats.intent_distribution.map((d, i) => (
                            <div key={i} className="flex items-center gap-2.5 px-3 py-2 rounded-xl bg-white/[0.03] border border-white/[0.05]">
                                <div
                                    className="w-2.5 h-2.5 rounded-full flex-shrink-0"
                                    style={{ backgroundColor: COLORS[i % COLORS.length], boxShadow: `0 0 8px ${COLORS[i % COLORS.length]}` }}
                                />
                                <div>
                                    <p className="text-[10px] text-gray-400 font-medium">{d.name}</p>
                                    <p className="text-xs text-white font-bold">{d.value}</p>
                                </div>
                            </div>
                        ))}
                    </div>
                </motion.div>

                {/* Weekly Trends */}
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.2 }}
                    className="p-7 rounded-3xl border border-white/[0.07] space-y-5"
                    style={{ background: 'linear-gradient(135deg, rgba(255,255,255,0.04) 0%, rgba(255,255,255,0.01) 100%)' }}
                >
                    <div className="flex items-center gap-3">
                        <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-indigo-600 to-cyan-600 flex items-center justify-center">
                            <TrendingUp size={16} className="text-white" />
                        </div>
                        <div>
                            <h3 className="font-bold text-sm text-white">Weekly Usage Trends</h3>
                            <p className="text-[10px] text-gray-500">Daily query volume this week</p>
                        </div>
                    </div>

                    <div className="h-[280px] w-full">
                        <ResponsiveContainer width="100%" height="100%">
                            <AreaChart data={stats.daily_queries} margin={{ top: 10, right: 10, left: -10, bottom: 0 }}>
                                <defs>
                                    <linearGradient id="colorQueries" x1="0" y1="0" x2="0" y2="1">
                                        <stop offset="0%" stopColor="#8b5cf6" stopOpacity={0.4} />
                                        <stop offset="100%" stopColor="#8b5cf6" stopOpacity={0} />
                                    </linearGradient>
                                    <filter id="lineGlow">
                                        <feDropShadow dx="0" dy="0" stdDeviation="3" floodColor="#8b5cf6" floodOpacity="0.6" />
                                    </filter>
                                </defs>
                                <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.04)" vertical={false} />
                                <XAxis
                                    dataKey="day"
                                    axisLine={false}
                                    tickLine={false}
                                    tick={{ fill: '#4b5563', fontSize: 11 }}
                                    dy={8}
                                />
                                <YAxis
                                    axisLine={false}
                                    tickLine={false}
                                    tick={{ fill: '#4b5563', fontSize: 11 }}
                                />
                                <Tooltip contentStyle={customTooltipStyle} itemStyle={{ color: '#a78bfa' }} />
                                <Area
                                    type="monotone"
                                    dataKey="queries"
                                    stroke="#8b5cf6"
                                    strokeWidth={3}
                                    fillOpacity={1}
                                    fill="url(#colorQueries)"
                                    filter="url(#lineGlow)"
                                    dot={{ fill: '#8b5cf6', r: 4, strokeWidth: 0 }}
                                    activeDot={{ r: 6, fill: '#a78bfa', strokeWidth: 2, stroke: '#050507' }}
                                />
                            </AreaChart>
                        </ResponsiveContainer>
                    </div>

                    {/* Weekly total */}
                    <div className="flex justify-between px-3 py-3 rounded-xl bg-violet-500/[0.07] border border-violet-500/15">
                        <div>
                            <p className="text-[10px] text-gray-500 uppercase tracking-widest">Weekly Total</p>
                            <p className="text-xl font-black gradient-text">{stats.daily_queries.reduce((s, d) => s + d.queries, 0)}</p>
                        </div>
                        <div className="text-right">
                            <p className="text-[10px] text-gray-500 uppercase tracking-widest">Peak Day</p>
                            <p className="text-xl font-black text-indigo-300">Thursday</p>
                        </div>
                    </div>
                </motion.div>
            </div>

            {/* Confidence Gauge */}
            <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.3 }}
                className="p-7 rounded-3xl border border-white/[0.07]"
                style={{ background: 'linear-gradient(135deg, rgba(255,255,255,0.04) 0%, rgba(255,255,255,0.01) 100%)' }}
            >
                <div className="flex items-center gap-3 mb-6">
                    <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-fuchsia-600 to-violet-600 flex items-center justify-center">
                        <BrainCircuit size={16} className="text-white" />
                    </div>
                    <div>
                        <h3 className="font-bold text-sm text-white">Confidence Distribution</h3>
                        <p className="text-[10px] text-gray-500">AI reliability across query categories</p>
                    </div>
                </div>
                <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
                    {[
                        { label: 'Exam Schedule', val: 92, color: 'from-violet-500 to-indigo-500' },
                        { label: 'Admissions', val: 87, color: 'from-fuchsia-500 to-purple-500' },
                        { label: 'Fee Queries', val: 95, color: 'from-cyan-500 to-blue-500' },
                        { label: 'General Info', val: 78, color: 'from-emerald-500 to-teal-500' }
                    ].map((c, i) => (
                        <div key={i} className="space-y-3 p-4 rounded-2xl bg-white/[0.03] border border-white/[0.05]">
                            <div className="flex justify-between">
                                <span className="text-xs text-gray-400 font-medium">{c.label}</span>
                                <span className="text-sm font-bold text-white">{c.val}%</span>
                            </div>
                            <div className="h-2 w-full bg-white/[0.06] rounded-full overflow-hidden">
                                <motion.div
                                    initial={{ width: 0 }}
                                    animate={{ width: `${c.val}%` }}
                                    transition={{ delay: 0.4 + i * 0.1, duration: 0.8 }}
                                    className={`h-full bg-gradient-to-r ${c.color} rounded-full`}
                                />
                            </div>
                        </div>
                    ))}
                </div>
            </motion.div>
        </div>
    );
};

export default Analytics;
