import React, { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import {
    PieChart, Pie, Cell,
    BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer,
    LineChart, Line, AreaChart, Area
} from 'recharts';
import {
    Users,
    MessageSquare,
    TrendingUp,
    AlertCircle,
    BrainCircuit,
    BarChart3
} from 'lucide-react';
import StatCard from '../components/StatCard';
import axios from 'axios';

const Analytics = () => {
    const [stats, setStats] = useState({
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

    const COLORS = ['#8b5cf6', '#6366f1', '#d946ef', '#3b82f6'];

    return (
        <div className="space-y-8 pb-12">
            {/* Stats Grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                <StatCard
                    icon={<MessageSquare size={20} />}
                    label="Total Queries"
                    value={stats.total_queries.toLocaleString()}
                    trend="+12%"
                    trendUp={true}
                />
                <StatCard
                    icon={<BrainCircuit size={20} />}
                    label="Avg Confidence"
                    value={`${(stats.avg_confidence * 100).toFixed(1)}%`}
                    trend="+2.4%"
                    trendUp={true}
                />
                <StatCard
                    icon={<Users size={20} />}
                    label="Active Students"
                    value="482"
                    trend="+5%"
                    trendUp={true}
                />
                <StatCard
                    icon={<AlertCircle size={20} />}
                    label="Low Conf. Alerts"
                    value="24"
                    trend="-8%"
                    trendUp={true}
                />
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                {/* Intent Distribution - Pie Chart */}
                <div className="glass p-8 rounded-3xl border border-white/5 space-y-6">
                    <div className="flex items-center gap-3">
                        <BarChart3 className="text-primary-ext" size={20} />
                        <h3 className="font-bold text-lg">Intent Distribution</h3>
                    </div>
                    <div className="h-[300px] w-full">
                        <ResponsiveContainer width="100%" height="100%">
                            <PieChart>
                                <Pie
                                    data={stats.intent_distribution}
                                    cx="50%"
                                    cy="50%"
                                    innerRadius={60}
                                    outerRadius={100}
                                    paddingAngle={5}
                                    dataKey="value"
                                >
                                    {stats.intent_distribution.map((entry, index) => (
                                        <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                                    ))}
                                </Pie>
                                <Tooltip
                                    contentStyle={{ backgroundColor: '#0a0a0a', border: '1px solid rgba(255,255,255,0.1)', borderRadius: '12px' }}
                                    itemStyle={{ color: '#fff' }}
                                />
                            </PieChart>
                        </ResponsiveContainer>
                    </div>
                    <div className="grid grid-cols-2 gap-4">
                        {stats.intent_distribution.map((d, i) => (
                            <div key={i} className="flex items-center gap-2">
                                <div className="w-3 h-3 rounded-full" style={{ backgroundColor: COLORS[i % COLORS.length] }} />
                                <span className="text-xs text-gray-400">{d.name}: {d.value}</span>
                            </div>
                        ))}
                    </div>
                </div>

                {/* Daily Queries - Area Chart */}
                <div className="glass p-8 rounded-3xl border border-white/5 space-y-6">
                    <div className="flex items-center gap-3">
                        <TrendingUp className="text-secondary-ext" size={20} />
                        <h3 className="font-bold text-lg">Weekly Usage Trends</h3>
                    </div>
                    <div className="h-[300px] w-full">
                        <ResponsiveContainer width="100%" height="100%">
                            <AreaChart data={stats.daily_queries}>
                                <defs>
                                    <linearGradient id="colorQueries" x1="0" y1="0" x2="0" y2="1">
                                        <stop offset="5%" stopColor="#8b5cf6" stopOpacity={0.3} />
                                        <stop offset="95%" stopColor="#8b5cf6" stopOpacity={0} />
                                    </linearGradient>
                                </defs>
                                <CartesianGrid strokeDasharray="3 3" stroke="#ffffff05" vertical={false} />
                                <XAxis dataKey="day" axisLine={false} tickLine={false} tick={{ fill: '#4b5563', fontSize: 12 }} dy={10} />
                                <YAxis axisLine={false} tickLine={false} tick={{ fill: '#4b5563', fontSize: 12 }} />
                                <Tooltip
                                    contentStyle={{ backgroundColor: '#0a0a0a', border: '1px solid rgba(255,255,255,0.1)', borderRadius: '12px' }}
                                />
                                <Area
                                    type="monotone"
                                    dataKey="queries"
                                    stroke="#8b5cf6"
                                    strokeWidth={3}
                                    fillOpacity={1}
                                    fill="url(#colorQueries)"
                                />
                            </AreaChart>
                        </ResponsiveContainer>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default Analytics;
