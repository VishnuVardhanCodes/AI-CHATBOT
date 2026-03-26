import React, { useState, useRef, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Send, BrainCircuit, Mic, X, Sparkles, User } from 'lucide-react';
import axios from 'axios';
import XaiPanel from '../components/XaiPanel';

const initialMessages = [
    {
        sender: 'bot',
        text: "Hello! 👋 I'm your AI Student Support assistant. How can I help you today?",
        prediction: null
    }
];

const quickPrompts = [
    "What are the exam dates?",
    "How do I apply for admission?",
    "What are the fee payment options?",
    "Contact the academic office"
];

const Chatbot = () => {
    const [messages, setMessages] = useState(initialMessages);
    const [input, setInput] = useState('');
    const [loading, setLoading] = useState(false);
    const [selectedPrediction, setSelectedPrediction] = useState(null);
    const [xaiOpen, setXaiOpen] = useState(false);
    const messagesEndRef = useRef(null);

    useEffect(() => {
        messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
    }, [messages, loading]);

    const handleSend = async (e, overrideInput) => {
        if (e) e.preventDefault();
        const text = overrideInput ?? input;
        if (!text.trim() || loading) return;

        const userMsg = { sender: 'user', text };
        setMessages(prev => [...prev, userMsg]);
        setInput('');
        setLoading(true);

        try {
            const res = await axios.post('/api/chat/query', { content: text, role: 'user' });
            const data = res.data;
            setMessages(prev => [...prev, {
                sender: 'bot',
                text: data.answer,
                prediction: data.explanation
            }]);
        } catch {
            setMessages(prev => [...prev, {
                sender: 'bot',
                text: "I'm having trouble connecting to the server. Please try again.",
                prediction: null
            }]);
        } finally {
            setLoading(false);
        }
    };

    const showXai = (prediction) => {
        setSelectedPrediction(prediction);
        setXaiOpen(true);
    };

    return (
        <div style={{ display: 'flex', height: 'calc(100vh - 128px)', gap: '20px', padding: '0 32px 32px' }}>

            {/* ── CHAT AREA ── */}
            <div style={{ flex: 1, display: 'flex', flexDirection: 'column', borderRadius: '24px', overflow: 'hidden', background: '#ffffff', border: '1px solid rgba(0,0,0,0.06)', boxShadow: '0 4px 20px rgba(0,0,0,0.03)' }}>

                {/* Chat Header */}
                <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', padding: '18px 24px', borderBottom: '1px solid rgba(0,0,0,0.04)', background: 'rgba(255,255,255,0.8)', backdropFilter: 'blur(10px)' }}>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
                        <div style={{ position: 'relative' }}>
                            <div style={{ width: '42px', height: '42px', borderRadius: '13px', background: 'linear-gradient(135deg,#7c3aed,#6d28d9)', display: 'flex', alignItems: 'center', justifyContent: 'center', boxShadow: '0 4px 14px rgba(124,58,237,0.3)' }}>
                                <BrainCircuit size={20} color="#fff" />
                            </div>
                            <div style={{ position: 'absolute', bottom: '2px', right: '2px', width: '8px', height: '8px', borderRadius: '50%', background: '#10b981', border: '2px solid #fff' }} />
                        </div>
                        <div>
                            <div style={{ fontWeight: 700, fontSize: '15px', color: '#1e293b' }}>XAI Assistant</div>
                            <div style={{ display: 'flex', alignItems: 'center', gap: '5px', fontSize: '11px', color: '#10b981' }}>
                                <div style={{ width: '6px', height: '6px', borderRadius: '50%', background: '#10b981' }} />
                                Online · XAI Powered
                            </div>
                        </div>
                    </div>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '6px', padding: '5px 12px', borderRadius: '99px', background: 'rgba(124,58,237,0.08)', border: '1px solid rgba(124,58,237,0.15)', fontSize: '12px', color: '#7c3aed', fontWeight: 600 }}>
                        <Sparkles size={11} /> Explainability Active
                    </div>
                </div>

                {/* Messages */}
                <div style={{ flex: 1, overflowY: 'auto', padding: '24px', display: 'flex', flexDirection: 'column', gap: '20px' }}>

                    {/* Quick prompts */}
                    {messages.length <= 1 && (
                        <div style={{ display: 'flex', flexWrap: 'wrap', gap: '10px', marginBottom: '20px' }}>
                            {quickPrompts.map((p, i) => (
                                <button
                                    key={i}
                                    onClick={() => handleSend(null, p)}
                                    style={{ padding: '8px 16px', borderRadius: '12px', background: '#f8fafc', border: '1px solid rgba(0,0,0,0.06)', color: '#64748b', fontSize: '13px', cursor: 'pointer', transition: 'all 0.2s' }}
                                    onMouseOver={e => { e.currentTarget.style.background = 'rgba(124,58,237,0.05)'; e.currentTarget.style.borderColor = 'rgba(124,58,237,0.2)'; e.currentTarget.style.color = '#7c3aed'; }}
                                    onMouseOut={e => { e.currentTarget.style.background = '#f8fafc'; e.currentTarget.style.borderColor = 'rgba(0,0,0,0.06)'; e.currentTarget.style.color = '#64748b'; }}
                                >
                                    {p}
                                </button>
                            ))}
                        </div>
                    )}

                    {messages.map((m, i) => (
                        <div key={i} style={{ alignSelf: m.sender === 'user' ? 'flex-end' : 'flex-start', maxWidth: '80%', display: 'flex', gap: '12px', flexDirection: m.sender === 'user' ? 'row-reverse' : 'row' }}>
                            <div style={{ width: '32px', height: '32px', borderRadius: '10px', background: m.sender === 'user' ? 'rgba(79,70,229,0.1)' : 'rgba(124,58,237,0.1)', display: 'flex', alignItems: 'center', justifyContent: 'center', color: m.sender === 'user' ? '#4f46e5' : '#7c3aed', flexShrink: 0 }}>
                                {m.sender === 'user' ? <User size={16} /> : <BrainCircuit size={16} />}
                            </div>
                            <div style={{ display: 'flex', flexDirection: 'column', gap: '6px' }}>
                                <div className={m.sender === 'user' ? 'bubble-user' : 'bubble-bot'} style={{ padding: '12px 16px', borderRadius: m.sender === 'user' ? '20px 4px 20px 20px' : '4px 20px 20px 20px', fontSize: '14px', lineHeight: 1.5 }}>
                                    {m.text}
                                </div>
                                {m.sender === 'bot' && m.prediction && (
                                    <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                                        <div style={{ fontSize: '11px', fontWeight: 700, color: '#94a3b8' }}>
                                            {(m.prediction.confidence_score * 100).toFixed(0)}% Confidence ·
                                        </div>
                                        <button
                                            onClick={() => showXai(m.prediction)}
                                            style={{ color: '#7c3aed', fontSize: '11px', fontWeight: 700, background: 'none', border: 'none', cursor: 'pointer', display: 'flex', alignItems: 'center', gap: '4px' }}
                                        >
                                            View XAI
                                        </button>
                                    </div>
                                )}
                            </div>
                        </div>
                    ))}
                    {loading && (
                        <div style={{ alignSelf: 'flex-start', display: 'flex', gap: '12px' }}>
                            <div style={{ width: '32px', height: '32px', borderRadius: '10px', background: 'rgba(124,58,237,0.1)', display: 'flex', alignItems: 'center', justifyContent: 'center', color: '#7c3aed' }}>
                                <BrainCircuit size={16} />
                            </div>
                            <div className="bubble-bot" style={{ padding: '12px 16px', borderRadius: '4px 20px 20px 20px', display: 'flex', gap: '4px' }}>
                                <div className="typing-dot" style={{ width: '4px', height: '4px', background: '#7c3aed' }} />
                                <div className="typing-dot" style={{ width: '4px', height: '4px', background: '#7c3aed' }} />
                                <div className="typing-dot" style={{ width: '4px', height: '4px', background: '#7c3aed' }} />
                            </div>
                        </div>
                    )}
                    <div ref={messagesEndRef} />
                </div>

                {/* Input Bar */}
                <div style={{ padding: '20px 24px 24px', background: 'rgba(255,255,255,0.8)', borderTop: '1px solid rgba(0,0,0,0.04)' }}>
                    <form onSubmit={handleSend} style={{ display: 'flex', gap: '12px', background: '#f8fafc', border: '1px solid rgba(0,0,0,0.06)', borderRadius: '18px', padding: '6px', transition: 'all 0.3s' }} className="input-glow">
                        <button type="button" style={{ width: '38px', height: '38px', borderRadius: '12px', border: 'none', background: 'transparent', color: '#94a3b8', cursor: 'pointer' }}>
                            <Mic size={18} />
                        </button>
                        <input
                            value={input}
                            onChange={(e) => setInput(e.target.value)}
                            placeholder="Type your academic query here..."
                            style={{ flex: 1, border: 'none', background: 'transparent', color: '#1e293b', fontSize: '14px', outline: 'none', padding: '0 4px' }}
                        />
                        <button
                            type="submit"
                            style={{ width: '42px', height: '42px', borderRadius: '14px', background: 'linear-gradient(135deg, #7c3aed, #6d28d9)', border: 'none', color: '#fff', display: 'flex', alignItems: 'center', justifyContent: 'center', cursor: 'pointer', boxShadow: '0 4px 12px rgba(124,58,237,0.3)' }}
                        >
                            <Send size={18} />
                        </button>
                    </form>
                    <div style={{ textAlign: 'center', marginTop: '12px', fontSize: '10px', color: '#94a3b8', fontWeight: 500 }}>
                        Powered by Explainable AI (XAI) · Aurora Knowledge Base
                    </div>
                </div>
            </div>

            {/* XAI SIDE PANEL PANEL */}
            <AnimatePresence>
                {xaiOpen && (
                    <motion.div
                        initial={{ x: 400, opacity: 0 }}
                        animate={{ x: 0, opacity: 1 }}
                        exit={{ x: 400, opacity: 0 }}
                        transition={{ type: 'spring', damping: 25, stiffness: 200 }}
                        style={{ width: '380px', height: '100%' }}
                    >
                        <XaiPanel prediction={selectedPrediction} onClose={() => setXaiOpen(false)} />
                    </motion.div>
                )}
            </AnimatePresence>
        </div>
    );
};

export default Chatbot;