import { useState, useEffect } from 'react'
import { motion } from 'framer-motion'
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, PieChart, Pie, Cell } from 'recharts'
import { TrendingUp, Users, MessageSquare, ShieldCheck } from 'lucide-react'

const COLORS = ['#6366f1', '#8b5cf6', '#ec4899', '#f43f5e', '#f59e0b']

export default function AnalyticsPage() {
    const [data, setData] = useState(null)

    useEffect(() => {
        // Mock fetching after 500ms
        setTimeout(() => {
            setData({
                intent_distribution: [
                    { name: 'Exam Schedule', value: 450 },
                    { name: 'Admissions', value: 300 },
                    { name: 'Fees', value: 250 },
                    { name: 'Attendance', value: 150 },
                    { name: 'Results', value: 100 },
                ],
                confidence_history: [
                    { day: 'Mon', avg: 0.81 },
                    { day: 'Tue', avg: 0.84 },
                    { day: 'Wed', avg: 0.79 },
                    { day: 'Thu', avg: 0.86 },
                    { day: 'Fri', avg: 0.82 },
                    { day: 'Sat', avg: 0.88 },
                    { day: 'Sun', avg: 0.85 },
                ]
            })
        }, 500)
    }, [])

    if (!data) return <div className="flex items-center justify-center h-full">Loading Analytics...</div>

    return (
        <div className="space-y-8 pb-12">
            {/* Stats Grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                <StatCard title="Total Queries" value="1,250" icon={<MessageSquare className="text-indigo-400" />} trend="+12%" />
                <StatCard title="Active Students" value="482" icon={<Users className="text-purple-400" />} trend="+5%" />
                <StatCard title="Avg Confidence" value="82.4%" icon={<ShieldCheck className="text-green-400" />} trend="+2%" />
                <StatCard title="Intent Accuracy" value="94%" icon={<TrendingUp className="text-pink-400" />} trend="+1%" />
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
                {/* Intent Distribution */}
                <div className="bg-[#1e293b] rounded-2xl p-6 border border-slate-700">
                    <h3 className="text-lg font-semibold mb-6">Intent Distribution</h3>
                    <div className="h-80 w-full">
                        <ResponsiveContainer width="100%" height="100%">
                            <PieChart>
                                <Pie
                                    data={data.intent_distribution}
                                    cx="50%"
                                    cy="50%"
                                    innerRadius={60}
                                    outerRadius={80}
                                    paddingAngle={5}
                                    dataKey="value"
                                >
                                    {data.intent_distribution.map((entry, index) => (
                                        <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                                    ))}
                                </Pie>
                                <Tooltip
                                    contentStyle={{ backgroundColor: '#1e293b', border: '1px solid #334155', borderRadius: '8px' }}
                                />
                            </PieChart>
                        </ResponsiveContainer>
                    </div>
                    <div className="mt-4 grid grid-cols-2 gap-2">
                        {data.intent_distribution.map((item, i) => (
                            <div key={item.name} className="flex items-center space-x-2 text-sm text-slate-400">
                                <div className="w-3 h-3 rounded-full" style={{ backgroundColor: COLORS[i % COLORS.length] }}></div>
                                <span>{item.name}: {item.value}</span>
                            </div>
                        ))}
                    </div>
                </div>

                {/* Confidence Over Time */}
                <div className="bg-[#1e293b] rounded-2xl p-6 border border-slate-700">
                    <h3 className="text-lg font-semibold mb-6">Model Confidence Trend</h3>
                    <div className="h-80 w-full">
                        <ResponsiveContainer width="100%" height="100%">
                            <BarChart data={data.confidence_history}>
                                <CartesianGrid strokeDasharray="3 3" stroke="#334155" vertical={false} />
                                <XAxis dataKey="day" stroke="#94a3b8" fontSize={12} tickLine={false} axisLine={false} />
                                <YAxis stroke="#94a3b8" fontSize={12} tickLine={false} axisLine={false} />
                                <Tooltip
                                    cursor={{ fill: '#334155', opacity: 0.4 }}
                                    contentStyle={{ backgroundColor: '#1e293b', border: '1px solid #334155', borderRadius: '8px' }}
                                />
                                <Bar dataKey="avg" fill="#6366f1" radius={[4, 4, 0, 0]} />
                            </BarChart>
                        </ResponsiveContainer>
                    </div>
                </div>
            </div>
        </div>
    )
}

function StatCard({ title, value, icon, trend }) {
    return (
        <motion.div
            whileHover={{ y: -5 }}
            className="bg-[#1e293b] p-6 rounded-2xl border border-slate-700 flex flex-col space-y-2"
        >
            <div className="flex items-center justify-between">
                <div className="p-2 bg-slate-800 rounded-lg">{icon}</div>
                <span className="text-green-400 text-xs font-bold leading-none">{trend}</span>
            </div>
            <div className="mt-4">
                <h4 className="text-slate-400 text-sm font-medium">{title}</h4>
                <p className="text-2xl font-bold mt-1">{value}</p>
            </div>
        </motion.div>
    )
}
