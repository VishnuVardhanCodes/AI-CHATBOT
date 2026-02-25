import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { MessageSquare, LayoutDashboard, Settings, Info, Search, Send, User, Bot, BarChart2 } from 'lucide-react'
import AnalyticsPage from './pages/AnalyticsPage'

import LoginPage from './pages/LoginPage'

function App() {
    const [activeTab, setActiveTab] = useState('chat')
    const [isLoggedIn, setIsLoggedIn] = useState(false)

    if (!isLoggedIn) {
        return <LoginPage onLogin={() => setIsLoggedIn(true)} />
    }

    return (
        <div className="min-h-screen bg-[#0f172a] text-slate-100 flex overflow-hidden">
            {/* Sidebar */}
            <nav className="w-20 lg:w-64 bg-[#1e293b] border-r border-slate-700 flex flex-col items-center lg:items-start p-4 space-y-8">
                <div className="flex items-center space-x-3 px-2">
                    <div className="w-10 h-10 bg-indigo-600 rounded-lg flex items-center justify-center">
                        <Bot size={24} className="text-white" />
                    </div>
                    <span className="hidden lg:block font-bold text-xl tracking-tight">SupportXAI</span>
                </div>

                <div className="flex-1 w-full flex flex-col space-y-2">
                    <NavItem
                        icon={<MessageSquare size={20} />}
                        label="Chat"
                        active={activeTab === 'chat'}
                        onClick={() => setActiveTab('chat')}
                    />
                    <NavItem
                        icon={<LayoutDashboard size={20} />}
                        label="Dashboard"
                        active={activeTab === 'dashboard'}
                        onClick={() => setActiveTab('dashboard')}
                    />
                    <NavItem
                        icon={<BarChart2 size={20} />}
                        label="Analytics"
                        active={activeTab === 'analytics'}
                        onClick={() => setActiveTab('analytics')}
                    />
                </div>

                <div className="w-full pt-4 border-t border-slate-700">
                    <NavItem icon={<Settings size={20} />} label="Settings" active={false} />
                    <NavItem icon={<Info size={20} />} label="Help" active={false} />
                </div>
            </nav>

            {/* Main Content */}
            <main className="flex-1 relative flex flex-col h-screen overflow-hidden">
                {/* Header */}
                <header className="h-16 border-b border-slate-700 flex items-center justify-between px-8 bg-[#0f172a]/50 backdrop-blur-md z-10">
                    <h1 className="text-lg font-medium text-slate-300">
                        {activeTab.charAt(0).toUpperCase() + activeTab.slice(1)}
                    </h1>
                    <div className="flex items-center space-x-4">
                        <div className="flex items-center space-x-2 px-3 py-1 bg-slate-800 rounded-full text-xs text-indigo-400 font-medium">
                            <span className="relative flex h-2 w-2">
                                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-green-400 opacity-75"></span>
                                <span className="relative inline-flex rounded-full h-2 w-2 bg-green-500"></span>
                            </span>
                            <span>Model Online</span>
                        </div>
                        <div
                            className="w-8 h-8 rounded-full bg-slate-700 border border-slate-600 flex items-center justify-center text-xs cursor-pointer hover:bg-slate-600 transition-colors"
                            onClick={() => setIsLoggedIn(false)}
                        >
                            JD
                        </div>
                    </div>
                </header>

                {/* Content Area */}
                <div className="flex-1 overflow-auto p-4 lg:p-8">
                    <AnimatePresence mode="wait">
                        {activeTab === 'chat' && (
                            <motion.div
                                initial={{ opacity: 0, y: 10 }}
                                animate={{ opacity: 1, y: 0 }}
                                exit={{ opacity: 0, y: -10 }}
                                className="h-full max-w-4xl mx-auto flex flex-col"
                                key="chat"
                            >
                                <div className="flex-1 space-y-6 mb-8 overflow-auto pr-4 scrollbar-thin scrollbar-thumb-slate-700">
                                    <ChatMessage role="bot" content="Hello! I'm your AI Student Support Assistant. How can I help you today?" />
                                    <ChatMessage role="user" content="When are the final exams starting for the spring semester?" />
                                    <ChatMessage
                                        role="bot"
                                        content="The final exams for the Spring 2026 semester are scheduled to start on May 11, 2026, and will conclude on May 22, 2026."
                                        hasExplanation
                                    />
                                </div>

                                <div className="relative">
                                    <input
                                        type="text"
                                        placeholder="Ask about admissions, fees, results, or attendance..."
                                        className="w-full bg-[#1e293b] border border-slate-700 rounded-2xl py-4 pl-6 pr-14 focus:outline-none focus:ring-2 focus:ring-indigo-500/50 transition-all text-slate-200"
                                    />
                                    <button className="absolute right-3 top-1/2 -translate-y-1/2 bg-indigo-600 hover:bg-indigo-500 text-white p-2 rounded-xl transition-colors">
                                        <Send size={18} />
                                    </button>
                                </div>
                            </motion.div>
                        )}
                        {activeTab === 'analytics' && (
                            <motion.div
                                initial={{ opacity: 0, x: 20 }}
                                animate={{ opacity: 1, x: 0 }}
                                exit={{ opacity: 0, x: -20 }}
                                className="h-full"
                                key="analytics"
                            >
                                <AnalyticsPage />
                            </motion.div>
                        )}
                        {activeTab === 'dashboard' && (
                            <motion.div
                                initial={{ opacity: 0, scale: 0.95 }}
                                animate={{ opacity: 1, scale: 1 }}
                                exit={{ opacity: 0, scale: 1.05 }}
                                className="h-full flex items-center justify-center text-slate-400"
                                key="dashboard"
                            >
                                Dashboard content coming soon...
                            </motion.div>
                        )}
                    </AnimatePresence>
                </div>
            </main>

            {/* Explanation Side Panel (Mockup) */}
            <aside className="hidden xl:flex w-80 bg-[#1e293b] border-l border-slate-700 p-6 flex-col space-y-6">
                <h2 className="text-sm font-semibold text-slate-400 uppercase tracking-wider">AI Explanation</h2>

                <div className="space-y-4">
                    <div className="bg-slate-800/50 rounded-xl p-4 border border-slate-700">
                        <span className="text-xs text-slate-400">Confidence Score</span>
                        <div className="mt-2 flex items-center space-x-3">
                            <div className="flex-1 h-2 bg-slate-700 rounded-full overflow-hidden">
                                <div className="h-full bg-green-500" style={{ width: '87%' }}></div>
                            </div>
                            <span className="text-sm font-bold text-green-400">87%</span>
                        </div>
                    </div>

                    <div className="space-y-2">
                        <span className="text-xs text-slate-400">Detected Intent</span>
                        <div className="bg-indigo-500/10 text-indigo-400 px-3 py-1.5 rounded-lg text-sm border border-indigo-500/20 inline-block">
                            exam_schedule
                        </div>
                    </div>

                    <div className="space-y-2">
                        <span className="text-xs text-slate-400">Reasoning Path</span>
                        <p className="text-sm text-slate-300 leading-relaxed italic">
                            "The query matched the 'exam_schedule' intent using TF-IDF similarity with high weights on keywords 'final', 'exams', and 'spring'."
                        </p>
                    </div>

                    <div className="space-y-2">
                        <span className="text-xs text-slate-400">Data Source</span>
                        <div className="text-sm text-indigo-300 flex items-center space-x-2">
                            <Search size={14} />
                            <span>Academic Calendar 2026</span>
                        </div>
                    </div>
                </div>
            </aside>
        </div>
    )
}

function NavItem({ icon, label, active, onClick }) {
    return (
        <button
            onClick={onClick}
            className={`w-full flex items-center space-x-3 px-4 py-3 rounded-xl transition-all ${active
                ? 'bg-indigo-600/10 text-indigo-400 border border-indigo-500/20'
                : 'text-slate-400 hover:bg-slate-800 hover:text-slate-200'
                }`}
        >
            {icon}
            <span className="hidden lg:block font-medium">{label}</span>
            {active && <motion.div layoutId="nav-pill" className="absolute left-0 w-1 h-6 bg-indigo-500 rounded-r-full" />}
        </button>
    )
}

function ChatMessage({ role, content, hasExplanation }) {
    return (
        <div className={`flex ${role === 'user' ? 'justify-end' : 'justify-start'}`}>
            <div className={`max-w-[80%] flex ${role === 'user' ? 'flex-row-reverse' : 'flex-row'} items-start space-x-3`}>
                <div className={`w-8 h-8 rounded-lg flex items-center justify-center flex-shrink-0 ${role === 'user' ? 'bg-indigo-600 ml-3' : 'bg-slate-700 mr-3'
                    }`}>
                    {role === 'user' ? <User size={16} /> : <Bot size={16} />}
                </div>
                <div className={`rounded-2xl px-4 py-3 text-sm leading-relaxed ${role === 'user'
                    ? 'bg-indigo-600 text-white rounded-tr-none'
                    : 'bg-[#1e293b] text-slate-200 border border-slate-700 rounded-tl-none'
                    }`}>
                    {content}
                    {hasExplanation && (
                        <div className="mt-2 pt-2 border-t border-slate-700/50 flex items-center space-x-2 text-[10px] text-indigo-400 uppercase tracking-widest font-bold">
                            <Info size={10} />
                            <span>Explainable AI Section Updated</span>
                        </div>
                    )}
                </div>
            </div>
        </div>
    )
}

export default App
