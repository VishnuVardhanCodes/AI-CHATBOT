import React, { useState, useRef, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Send, User, Bot, ThumbsUp, ThumbsDown, BrainCircuit } from 'lucide-react';
import XaiPanel from '../components/XaiPanel';
import axios from 'axios';

const Chatbot = () => {
    const [messages, setMessages] = useState([
        {
            role: 'bot',
            content: 'Hello! I am your AI Student Support assistant. How can I help you today?',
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
                content: data.answer,  // ✅ Correct field
                timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
                prediction: data.explanation  // ✅ Send only explanation to XAI panel
            };

            setMessages(prev => [...prev, botMsg]);
            setSelectedPrediction(data.explanation);

        } catch (error) {
            console.error('Chat error:', error);
            setMessages(prev => [...prev, {
                role: 'bot',
                content: 'Sorry, I encountered an error connecting to the AI engine.',
                timestamp: 'ERR',
                prediction: null
            }]);
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="flex h-[calc(100vh-160px)] gap-6 overflow-hidden">
            {/* Chat Area */}
            <div className="flex-1 flex flex-col glass rounded-3xl overflow-hidden border border-white/5">

                {/* Chat History */}
                <div className="flex-1 overflow-y-auto p-6 space-y-6 scrollbar-hide">
                    <AnimatePresence>
                        {messages.map((m, i) => (
                            <motion.div
                                key={i}
                                initial={{ opacity: 0, y: 10 }}
                                animate={{ opacity: 1, y: 0 }}
                                className={`flex ${m.role === 'user' ? 'justify-end' : 'justify-start'}`}
                            >
                                <div className={`max-w-[80%] flex gap-3 ${m.role === 'user' ? 'flex-row-reverse' : ''}`}>

                                    <div className={`w-8 h-8 rounded-full shrink-0 flex items-center justify-center ${m.role === 'user'
                                            ? 'bg-primary-ext text-white'
                                            : 'bg-white/10 text-primary-ext'
                                        }`}>
                                        {m.role === 'user' ? <User size={16} /> : <Bot size={16} />}
                                    </div>

                                    <div className="space-y-1">
                                        <div
                                            onClick={() => m.prediction && setSelectedPrediction(m.prediction)}
                                            className={`p-4 rounded-2xl text-sm leading-relaxed cursor-pointer transition-all ${m.role === 'user'
                                                    ? 'bg-primary-ext text-white rounded-tr-none'
                                                    : 'glass border border-white/10 text-gray-200 rounded-tl-none hover:border-primary-ext/30'
                                                }`}
                                        >
                                            {m.content}
                                        </div>

                                        <div className={`flex items-center gap-3 text-[10px] text-gray-500 ${m.role === 'user' ? 'justify-end' : 'justify-start'
                                            }`}>
                                            <span>{m.timestamp}</span>

                                            {m.role === 'bot' && m.prediction && (
                                                <div className="flex gap-2">
                                                    <button className="hover:text-white transition-colors">
                                                        <ThumbsUp size={12} />
                                                    </button>
                                                    <button className="hover:text-white transition-colors">
                                                        <ThumbsDown size={12} />
                                                    </button>
                                                    <button
                                                        onClick={() => setSelectedPrediction(m.prediction)}
                                                        className="hover:text-white transition-colors"
                                                        title="See Reasoning"
                                                    >
                                                        <BrainCircuit size={12} />
                                                    </button>
                                                </div>
                                            )}
                                        </div>
                                    </div>
                                </div>
                            </motion.div>
                        ))}
                    </AnimatePresence>

                    {loading && (
                        <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="flex justify-start">
                            <div className="glass p-4 rounded-2xl rounded-tl-none flex gap-1">
                                <div className="w-1.5 h-1.5 bg-gray-500 rounded-full typing-dot" />
                                <div className="w-1.5 h-1.5 bg-gray-500 rounded-full typing-dot" />
                                <div className="w-1.5 h-1.5 bg-gray-500 rounded-full typing-dot" />
                            </div>
                        </motion.div>
                    )}

                    <div ref={chatEndRef} />
                </div>

                {/* Input Area */}
                <div className="p-6 border-t border-white/5 bg-white/5">
                    <form onSubmit={handleSend} className="relative">
                        <input
                            value={input}
                            onChange={(e) => setInput(e.target.value)}
                            placeholder="Ask about exams, fees, or admissions..."
                            className="w-full bg-[#0a0a0a] border border-white/10 rounded-2xl py-4 pl-6 pr-14 focus:outline-none focus:ring-2 focus:ring-primary-ext/50 focus:border-primary-ext transition-all text-sm"
                        />
                        <button
                            type="submit"
                            disabled={loading}
                            className="absolute right-3 top-1/2 -translate-y-1/2 w-10 h-10 bg-primary-ext text-white rounded-xl flex items-center justify-center disabled:opacity-50"
                        >
                            <Send size={18} />
                        </button>
                    </form>
                </div>
            </div>

            {/* Explainability Panel */}
            <div className="w-80 glass rounded-3xl border border-white/5 overflow-hidden hidden xl:block">
                <XaiPanel prediction={selectedPrediction} />
            </div>
        </div>
    );
};

export default Chatbot;