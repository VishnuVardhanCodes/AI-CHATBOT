import React, { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import {
    PieChart, Pie, Cell,
    AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer
} from 'recharts';
import {
    Users, MessageSquare, TrendingUp, AlertCircle,
    BrainCircuit, BarChart3, Sparkles, Activity
} from 'lucide-react';
import StatCard from '../components/StatCard';

const Analytics = () => {
    const stats = {
        total_queries: 1254,
        avg_confidence: 0.88,
        intent_distribution: [
            { name: 'Exam Schedule', value: 400 },
            { name: 'Admissions', value: 300 },
            { name: 'Fees', value: 300 },
            { name: 'General', value: 254 }
        ],
        daily_queries: [
            { day: 'Mon', queries: 45 }, { day: 'Tue', queries: 52 },
            { day: 'Wed', queries: 48 }, { day: 'Thu', queries: 61 },
            { day: 'Fri', queries: 55 }, { day: 'Sat', queries: 32 },
            { day: 'Sun', queries: 28 }
        ]
    };

    const COLORS = ['#8b5cf6', '#6366f1', '#d946ef', '#06b6d4'];
    const tooltipStyle = { backgroundColor: '#0a0812', border: '1px solid rgba(139,92,246,0.2)', borderRadius: '12px', color: '#fff', fontSize: '12px', boxShadow: '0 8px 32px rgba(0,0,0,0.45)' };

    const cardStyle = { padding: '28px', borderRadius: '20px', background: 'linear-gradient(135deg, rgba(255,255,255,0.04) 0%, rgba(255,255,255,0.01) 100%)', border: '1px solid rgba(255,255,255,0.07)' };

    return (
        <div style={{ display: 'flex', flexDirection: 'column', gap: '28px', paddingBottom: '48px' }}>

            {/* Page Header */}
            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', flexWrap: 'wrap', gap: '16px' }}>
                <div>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '6px', color: '#a78bfa', fontSize: '11px', fontWeight: 700, textTransform: 'uppercase', letterSpacing: '2px', marginBottom: '8px' }}>
                        <Activity size={11} /> Analytics
                    </div>
                    <h1 style={{ fontSize: '24px', fontWeight: 900, color: '#fff', margin: '0 0 4px', letterSpacing: '-0.5px' }}>System Intelligence</h1>
                    <p style={{ color: '#6b7280', fontSize: '13px', margin: 0 }}>Real-time insights into AI performance and usage</p>
                </div>
                <div style={{ display: 'flex', alignItems: 'center', gap: '6px', padding: '8px 16px', borderRadius: '12px', background: 'rgba(139,92,246,0.08)', border: '1px solid rgba(139,92,246,0.2)', fontSize: '12px', fontWeight: 600, color: '#c4b5fd' }}>
                    <Sparkles size={11} /> Live Dashboard
                </div>
            </div>

            {/* Stat Cards */}
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: '16px' }}>
                <StatCard icon={<MessageSquare size={19} />} label="Total Queries" value={stats.total_queries.toLocaleString()} trend="+12%" trendUp={true} gradient="from-violet-600 to-indigo-700" glow="rgba(139,92,246,0.35)" />
                <StatCard icon={<BrainCircuit size={19} />} label="Avg Confidence" value={`${(stats.avg_confidence * 100).toFixed(1)}%`} trend="+2.4%" trendUp={true} gradient="from-fuchsia-600 to-purple-700" glow="rgba(217,70,239,0.35)" />
                <StatCard icon={<Users size={19} />} label="Active Students" value="482" trend="+5%" trendUp={true} gradient="from-cyan-500 to-blue-700" glow="rgba(6,182,212,0.35)" />
                <StatCard icon={<AlertCircle size={19} />} label="Low Conf. Alerts" value="24" trend="-8%" trendUp={false} gradient="from-emerald-500 to-teal-700" glow="rgba(16,185,129,0.35)" />
            </div>

            {/* Charts */}
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))', gap: '20px' }}>
                {/* Intent Pie */}
                <div style={cardStyle}>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '12px', marginBottom: '20px' }}>
                        <div style={{ width: '36px', height: '36px', borderRadius: '10px', background: 'linear-gradient(135deg,#8b5cf6,#6d28d9)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                            <BarChart3 size={16} color="#fff" />
                        </div>
                        <div>
                            <h3 style={{ fontWeight: 700, fontSize: '14px', color: '#fff', margin: 0 }}>Intent Distribution</h3>
                            <p style={{ fontSize: '11px', color: '#6b7280', margin: 0 }}>How students use the chatbot</p>
                        </div>
                    </div>
                    <div style={{ height: '240px' }}>
                        <ResponsiveContainer width="100%" height="100%">
                            <PieChart>
                                <Pie data={stats.intent_distribution} cx="50%" cy="50%" innerRadius={55} outerRadius={90} paddingAngle={4} dataKey="value" strokeWidth={0}>
                                    {stats.intent_distribution.map((_, i) => <Cell key={i} fill={COLORS[i]} />)}
                                </Pie>
                                <Tooltip contentStyle={tooltipStyle} />
                            </PieChart>
                        </ResponsiveContainer>
                    </div>
                    <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '8px', marginTop: '16px' }}>
                        {stats.intent_distribution.map((d, i) => (
                            <div key={i} style={{ display: 'flex', alignItems: 'center', gap: '8px', padding: '8px 10px', borderRadius: '10px', background: 'rgba(255,255,255,0.03)', border: '1px solid rgba(255,255,255,0.05)' }}>
                                <div style={{ width: '8px', height: '8px', borderRadius: '50%', flexShrink: 0, background: COLORS[i], boxShadow: `0 0 8px ${COLORS[i]}` }} />
                                <div>
                                    <p style={{ fontSize: '10px', color: '#6b7280', margin: 0 }}>{d.name}</p>
                                    <p style={{ fontSize: '12px', color: '#fff', fontWeight: 700, margin: 0 }}>{d.value}</p>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>

                {/* Weekly Area */}
                <div style={cardStyle}>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '12px', marginBottom: '20px' }}>
                        <div style={{ width: '36px', height: '36px', borderRadius: '10px', background: 'linear-gradient(135deg,#6366f1,#06b6d4)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                            <TrendingUp size={16} color="#fff" />
                        </div>
                        <div>
                            <h3 style={{ fontWeight: 700, fontSize: '14px', color: '#fff', margin: 0 }}>Weekly Usage</h3>
                            <p style={{ fontSize: '11px', color: '#6b7280', margin: 0 }}>Daily query volume this week</p>
                        </div>
                    </div>
                    <div style={{ height: '240px' }}>
                        <ResponsiveContainer width="100%" height="100%">
                            <AreaChart data={stats.daily_queries} margin={{ top: 8, right: 8, left: -16, bottom: 0 }}>
                                <defs>
                                    <linearGradient id="colorQ" x1="0" y1="0" x2="0" y2="1">
                                        <stop offset="0%" stopColor="#8b5cf6" stopOpacity={0.4} />
                                        <stop offset="100%" stopColor="#8b5cf6" stopOpacity={0} />
                                    </linearGradient>
                                </defs>
                                <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.04)" vertical={false} />
                                <XAxis dataKey="day" axisLine={false} tickLine={false} tick={{ fill: '#4b5563', fontSize: 11 }} dy={8} />
                                <YAxis axisLine={false} tickLine={false} tick={{ fill: '#4b5563', fontSize: 11 }} />
                                <Tooltip contentStyle={tooltipStyle} itemStyle={{ color: '#a78bfa' }} />
                                <Area type="monotone" dataKey="queries" stroke="#8b5cf6" strokeWidth={3} fill="url(#colorQ)" fillOpacity={1} dot={{ fill: '#8b5cf6', r: 3, strokeWidth: 0 }} activeDot={{ r: 5, fill: '#a78bfa', stroke: '#060608', strokeWidth: 2 }} />
                            </AreaChart>
                        </ResponsiveContainer>
                    </div>
                    <div style={{ display: 'flex', justifyContent: 'space-between', marginTop: '16px', padding: '12px 16px', borderRadius: '12px', background: 'rgba(139,92,246,0.06)', border: '1px solid rgba(139,92,246,0.14)' }}>
                        <div>
                            <p style={{ fontSize: '10px', color: '#6b7280', margin: '0 0 4px', textTransform: 'uppercase', letterSpacing: '1px' }}>Weekly Total</p>
                            <p style={{ fontSize: '20px', fontWeight: 900, color: '#c4b5fd', margin: 0 }}>{stats.daily_queries.reduce((s, d) => s + d.queries, 0)}</p>
                        </div>
                        <div style={{ textAlign: 'right' }}>
                            <p style={{ fontSize: '10px', color: '#6b7280', margin: '0 0 4px', textTransform: 'uppercase', letterSpacing: '1px' }}>Peak Day</p>
                            <p style={{ fontSize: '20px', fontWeight: 900, color: '#818cf8', margin: 0 }}>Thursday</p>
                        </div>
                    </div>
                </div>
            </div>

            {/* Confidence Distribution */}
            <div style={cardStyle}>
                <div style={{ display: 'flex', alignItems: 'center', gap: '12px', marginBottom: '24px' }}>
                    <div style={{ width: '36px', height: '36px', borderRadius: '10px', background: 'linear-gradient(135deg,#d946ef,#8b5cf6)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                        <BrainCircuit size={16} color="#fff" />
                    </div>
                    <div>
                        <h3 style={{ fontWeight: 700, fontSize: '14px', color: '#fff', margin: 0 }}>Confidence by Category</h3>
                        <p style={{ fontSize: '11px', color: '#6b7280', margin: 0 }}>AI reliability across query types</p>
                    </div>
                </div>
                <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(180px, 1fr))', gap: '14px' }}>
                    {[
                        { label: 'Exam Schedule', val: 92, color: '#8b5cf6' },
                        { label: 'Admissions', val: 87, color: '#d946ef' },
                        { label: 'Fee Queries', val: 95, color: '#06b6d4' },
                        { label: 'General Info', val: 78, color: '#10b981' }
                    ].map((c, i) => (
                        <div key={i} style={{ padding: '16px', borderRadius: '14px', background: 'rgba(255,255,255,0.02)', border: '1px solid rgba(255,255,255,0.05)' }}>
                            <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '10px' }}>
                                <span style={{ fontSize: '12px', color: '#9ca3af', fontWeight: 500 }}>{c.label}</span>
                                <span style={{ fontSize: '14px', fontWeight: 800, color: '#fff' }}>{c.val}%</span>
                            </div>
                            <div style={{ height: '6px', background: 'rgba(255,255,255,0.06)', borderRadius: '99px', overflow: 'hidden' }}>
                                <motion.div
                                    initial={{ width: 0 }}
                                    animate={{ width: `${c.val}%` }}
                                    transition={{ delay: 0.3 + i * 0.1, duration: 0.8 }}
                                    style={{ height: '100%', borderRadius: '99px', background: c.color, boxShadow: `0 0 8px ${c.color}80` }}
                                />
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </div>
    );
};

export default Analytics;
