import React, { useState, useRef, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Send, User, Bot, ThumbsUp, ThumbsDown, BrainCircuit, Sparkles, Mic } from 'lucide-react';
import XaiPanel from '../components/XaiPanel';
import axios from 'axios';

const Chatbot = () => {
    const [messages, setMessages] = useState([
        {
            role: 'bot',
            content: 'Hello! 👋 I am your AI Student Support assistant, powered by Explainable AI. I can answer questions about exams, admissions, fees, and more — with full transparency on my reasoning. How can I help you today?',
            timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
            prediction: null
        }
    ]);

    const [input, setInput] = useState('');
    const [loading, setLoading] = useState(false);
    const [selectedPrediction, setSelectedPrediction] = useState(null);
    const chatEndRef = useRef(null);

    const scrollToBottom = () => {
        chatEndRef.current?.scrollIntoView({ behavior: 'smooth' });
    };

    useEffect(() => {
        scrollToBottom();
    }, [messages]);

    const handleSend = async (e) => {
        e.preventDefault();
        if (!input.trim() || loading) return;

        const userMsg = {
            role: 'user',
            content: input,
            timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
        };

        setMessages(prev => [...prev, userMsg]);
        setInput('');
        setLoading(true);

        try {
            const response = await axios.post('http://localhost:8000/chat/query', {
                role: "student",
                content: input
            });

            const data = response.data;

            const botMsg = {
                role: 'bot',
                content: data.answer,
                timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
                prediction: data.explanation
            };

            setMessages(prev => [...prev, botMsg]);
            setSelectedPrediction(data.explanation);

        } catch (error) {
            console.error('Chat error:', error);
            setMessages(prev => [...prev, {
                role: 'bot',
                content: 'Sorry, I encountered an issue connecting to the AI engine. Please try again in a moment.',
                timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
                prediction: null
            }]);
        } finally {
            setLoading(false);
        }
    };

    const quickPrompts = [
        'Exam schedule?',
        'Fee structure',
        'Admission process',
        'Library hours'
    ];

    return (
        <div className="flex h-[calc(100vh-130px)] gap-5 overflow-hidden">
            {/* ─── Chat Area ─── */}
            <div className="flex-1 flex flex-col rounded-3xl overflow-hidden border border-white/[0.07] relative"
                style={{ background: 'linear-gradient(180deg, rgba(255,255,255,0.025) 0%, rgba(255,255,255,0.015) 100%)' }}>

                {/* Chat Header */}
                <div className="flex items-center justify-between px-6 py-4 border-b border-white/[0.06]"
                    style={{ background: 'rgba(255,255,255,0.02)' }}>
                    <div className="flex items-center gap-3">
                        <div className="relative">
                            <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-violet-600 to-indigo-700 flex items-center justify-center shadow-lg shadow-violet-500/30">
                                <BrainCircuit size={18} className="text-white" />
                            </div>
                            <span className="absolute -bottom-0.5 -right-0.5 w-3 h-3 rounded-full bg-green-400 border-2 border-[#050507]" />
                        </div>
                        <div>
                            <p className="font-bold text-sm text-white">XAI Assistant</p>
                            <p className="text-[10px] text-green-400 font-medium flex items-center gap-1">
                                <span className="w-1.5 h-1.5 rounded-full bg-green-400 animate-pulse inline-block" />
                                Online · Explainability Active
                            </p>
                        </div>
                    </div>
                    <div className="flex items-center gap-2 text-xs text-gray-500 px-3 py-1.5 rounded-full glass border border-violet-500/20">
                        <Sparkles size={12} className="text-violet-400" />
                        <span className="text-violet-300 font-medium">XAI Powered</span>
                    </div>
                </div>

                {/* Chat Messages */}
                <div className="flex-1 overflow-y-auto p-6 space-y-6 scrollbar-hide">
                    <AnimatePresence>
                        {messages.map((m, i) => (
                            <motion.div
                                key={i}
                                initial={{ opacity: 0, y: 16, scale: 0.97 }}
                                animate={{ opacity: 1, y: 0, scale: 1 }}
                                transition={{ duration: 0.4, ease: [0.4, 0, 0.2, 1] }}
                                className={`flex ${m.role === 'user' ? 'justify-end' : 'justify-start'}`}
                            >
                                <div className={`max-w-[80%] flex gap-3 ${m.role === 'user' ? 'flex-row-reverse' : ''}`}>
                                    {/* Avatar */}
                                    <div className={`w-9 h-9 rounded-xl shrink-0 flex items-center justify-center text-white ${m.role === 'user'
                                            ? 'bg-gradient-to-br from-violet-600 to-indigo-700 shadow-lg shadow-violet-500/30'
                                            : 'bg-white/[0.07] border border-white/10'
                                        }`}>
                                        {m.role === 'user'
                                            ? <User size={16} />
                                            : <BrainCircuit size={16} className="text-violet-400" />
                                        }
                                    </div>

                                    <div className="space-y-1.5">
                                        {/* Bubble */}
                                        <div
                                            onClick={() => m.prediction && setSelectedPrediction(m.prediction)}
                                            className={`p-4 rounded-2xl text-sm leading-relaxed transition-all duration-300 ${m.role === 'user'
                                                    ? 'bubble-user rounded-tr-none cursor-default'
                                                    : `bubble-bot rounded-tl-none ${m.prediction ? 'cursor-pointer hover:border-violet-500/30' : 'cursor-default'}`
                                                }`}
                                        >
                                            {m.content}
                                            {/* XAI badge on bot messages with prediction */}
                                            {m.role === 'bot' && m.prediction && (
                                                <div className="mt-2.5 pt-2.5 border-t border-white/10 flex items-center gap-2">
                                                    <span className="text-[10px] px-2 py-0.5 rounded-full bg-violet-500/15 text-violet-300 border border-violet-500/20 font-medium flex items-center gap-1">
                                                        <BrainCircuit size={10} />
                                                        Click to see reasoning
                                                    </span>
                                                </div>
                                            )}
                                        </div>

                                        {/* Meta row */}
                                        <div className={`flex items-center gap-3 text-[10px] text-gray-600 ${m.role === 'user' ? 'justify-end' : 'justify-start'}`}>
                                            <span>{m.timestamp}</span>
                                            {m.role === 'bot' && m.prediction && (
                                                <div className="flex gap-2">
                                                    <button className="hover:text-green-400 text-gray-600 transition-colors">
                                                        <ThumbsUp size={11} />
                                                    </button>
                                                    <button className="hover:text-red-400 text-gray-600 transition-colors">
                                                        <ThumbsDown size={11} />
                                                    </button>
                                                </div>
                                            )}
                                        </div>
                                    </div>
                                </div>
                            </motion.div>
                        ))}
                    </AnimatePresence>

                    {/* Typing Indicator */}
                    {loading && (
                        <motion.div
                            initial={{ opacity: 0, y: 8 }}
                            animate={{ opacity: 1, y: 0 }}
                            className="flex justify-start"
                        >
                            <div className="flex gap-3">
                                <div className="w-9 h-9 rounded-xl bg-white/[0.07] border border-white/10 flex items-center justify-center">
                                    <BrainCircuit size={16} className="text-violet-400" />
                                </div>
                                <div className="bubble-bot rounded-2xl rounded-tl-none px-5 py-4 flex gap-1.5 items-center">
                                    <div className="w-2 h-2 bg-violet-400/60 rounded-full typing-dot" />
                                    <div className="w-2 h-2 bg-violet-400/60 rounded-full typing-dot" style={{ animationDelay: '0.2s' }} />
                                    <div className="w-2 h-2 bg-violet-400/60 rounded-full typing-dot" style={{ animationDelay: '0.4s' }} />
                                </div>
                            </div>
                        </motion.div>
                    )}

                    <div ref={chatEndRef} />
                </div>

                {/* Quick Prompts */}
                {messages.length === 1 && !loading && (
                    <div className="px-6 pb-3 flex gap-2 flex-wrap">
                        {quickPrompts.map((q, i) => (
                            <button
                                key={i}
                                onClick={() => setInput(q)}
                                className="text-xs px-3.5 py-2 rounded-xl glass border border-violet-500/20 text-violet-300 hover:bg-violet-500/15 hover:border-violet-500/40 transition-all"
                            >
                                {q}
                            </button>
                        ))}
                    </div>
                )}

                {/* ─── Input Area ─── */}
                <div className="px-6 py-5 border-t border-white/[0.06]"
                    style={{ background: 'rgba(255,255,255,0.02)' }}>
                    <form onSubmit={handleSend} className="relative flex items-center gap-3">
                        <div className="flex-1 relative">
                            <input
                                value={input}
                                onChange={(e) => setInput(e.target.value)}
                                placeholder="Ask about exams, fees, admissions..."
                                className="w-full bg-white/[0.05] border border-white/[0.08] rounded-2xl py-4 pl-5 pr-14
                                           focus:outline-none input-glow focus:bg-white/[0.07]
                                           transition-all duration-300 text-sm placeholder:text-gray-600"
                            />
                            <button
                                type="button"
                                className="absolute right-3 top-1/2 -translate-y-1/2 w-9 h-9 rounded-xl glass border border-white/10 flex items-center justify-center text-gray-500 hover:text-violet-400 hover:border-violet-500/30 transition-all"
                            >
                                <Mic size={16} />
                            </button>
                        </div>
                        <button
                            type="submit"
                            disabled={loading || !input.trim()}
                            className="btn-primary w-12 h-12 rounded-2xl flex items-center justify-center disabled:opacity-40 disabled:cursor-not-allowed flex-shrink-0 shadow-lg shadow-violet-500/30"
                        >
                            <Send size={18} />
                        </button>
                    </form>
                </div>
            </div>

            {/* ─── XAI Panel ─── */}
            <div className="w-80 flex-shrink-0 rounded-3xl overflow-hidden border border-white/[0.07] hidden xl:block"
                style={{ background: 'linear-gradient(180deg, rgba(255,255,255,0.025) 0%, rgba(255,255,255,0.015) 100%)' }}>
                <XaiPanel prediction={selectedPrediction} />
            </div>
        </div>
    );
};

export default Chatbot;