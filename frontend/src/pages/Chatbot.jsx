import React, { useState, useRef, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Send, BrainCircuit, Mic, X, Sparkles } from 'lucide-react';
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
            const res = await axios.post('http://localhost:8000/chat/query', { content: text, role: 'user' });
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
        <div style={{ display: 'flex', height: 'calc(100vh - 128px)', gap: '20px' }}>

            {/* ── CHAT AREA ── */}
            <div style={{ flex: 1, display: 'flex', flexDirection: 'column', borderRadius: '24px', overflow: 'hidden', background: 'linear-gradient(160deg, rgba(15,12,30,0.95) 0%, rgba(6,6,8,0.99) 100%)', border: '1px solid rgba(255,255,255,0.07)' }}>

                {/* Chat Header */}
                <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', padding: '18px 24px', borderBottom: '1px solid rgba(255,255,255,0.06)', background: 'rgba(255,255,255,0.02)' }}>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
                        <div style={{ position: 'relative' }}>
                            <div style={{ width: '42px', height: '42px', borderRadius: '13px', background: 'linear-gradient(135deg,#8b5cf6,#6d28d9)', display: 'flex', alignItems: 'center', justifyContent: 'center', boxShadow: '0 4px 14px rgba(139,92,246,0.4)' }}>
                                <BrainCircuit size={20} color="#fff" />
                            </div>
                            <div style={{ position: 'absolute', bottom: '2px', right: '2px', width: '8px', height: '8px', borderRadius: '50%', background: '#10b981', border: '2px solid #060608', boxShadow: '0 0 6px #10b981' }} />
                        </div>
                        <div>
                            <div style={{ fontWeight: 700, fontSize: '15px', color: '#f1f0f7' }}>XAI Assistant</div>
                            <div style={{ display: 'flex', alignItems: 'center', gap: '5px', fontSize: '11px', color: '#10b981' }}>
                                <div style={{ width: '5px', height: '5px', borderRadius: '50%', background: '#10b981', boxShadow: '0 0 5px #10b981', animation: 'pulse 2s infinite' }} />
                                Online · XAI Powered
                            </div>
                        </div>
                    </div>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '6px', padding: '5px 12px', borderRadius: '99px', background: 'rgba(139,92,246,0.1)', border: '1px solid rgba(139,92,246,0.2)', fontSize: '11px', color: '#c4b5fd', fontWeight: 600 }}>
                        <Sparkles size={10} /> Explainability Active
                    </div>
                </div>

                {/* Messages */}
                <div style={{ flex: 1, overflowY: 'auto', padding: '24px', display: 'flex', flexDirection: 'column', gap: '20px', scrollbarWidth: 'thin', scrollbarColor: 'rgba(139,92,246,0.3) transparent' }}>

                    {/* Quick prompts */}
                    {messages.length <= 1 && (
                        <div style={{ display: 'flex', flexWrap: 'wrap', gap: '8px', paddingBottom: '8px' }}>
                            {quickPrompts.map((q, i) => (
                                <button key={i} onClick={() => handleSend(null, q)} style={{ padding: '8px 16px', borderRadius: '99px', background: 'rgba(139,92,246,0.1)', border: '1px solid rgba(139,92,246,0.22)', color: '#c4b5fd', fontSize: '12px', fontWeight: 600, cursor: 'pointer', textAlign: 'left' }}>
                                    {q}
                                </button>
                            ))}
                        </div>
                    )}

                    <AnimatePresence initial={false}>
                        {messages.map((msg, i) => (
                            <motion.div
                                key={i}
                                initial={{ opacity: 0, y: 12 }}
                                animate={{ opacity: 1, y: 0 }}
                                transition={{ duration: 0.3 }}
                                style={{ display: 'flex', flexDirection: msg.sender === 'user' ? 'row-reverse' : 'row', alignItems: 'flex-start', gap: '12px' }}
                            >
                                {/* Avatar */}
                                <div style={{ width: '36px', height: '36px', borderRadius: '11px', flexShrink: 0, display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '11px', fontWeight: 800, color: '#fff', ...(msg.sender === 'user' ? { background: 'linear-gradient(135deg,#8b5cf6,#6d28d9)' } : { background: 'rgba(139,92,246,0.18)', border: '1px solid rgba(139,92,246,0.28)' }) }}>
                                    {msg.sender === 'user' ? 'JD' : <BrainCircuit size={16} color="#a78bfa" />}
                                </div>

                                {/* Bubble */}
                                <div style={{ maxWidth: '72%', position: 'relative' }}>
                                    <div
                                        className={msg.sender === 'user' ? 'bubble-user' : 'bubble-bot'}
                                        style={{ padding: '13px 18px', borderRadius: msg.sender === 'user' ? '18px 18px 0 18px' : '18px 18px 18px 0', fontSize: '14px', lineHeight: 1.65 }}
                                    >
                                        {msg.text}
                                    </div>
                                    {/* XAI badge on bot messages */}
                                    {msg.sender === 'bot' && msg.prediction && (
                                        <button
                                            onClick={() => showXai(msg.prediction)}
                                            style={{ marginTop: '8px', display: 'flex', alignItems: 'center', gap: '5px', padding: '4px 12px', borderRadius: '99px', background: 'rgba(139,92,246,0.12)', border: '1px solid rgba(139,92,246,0.25)', color: '#c4b5fd', fontSize: '11px', fontWeight: 700, cursor: 'pointer' }}
                                        >
                                            <Sparkles size={10} /> {(msg.prediction.confidence_score * 100).toFixed(0)}% Confidence · View XAI
                                        </button>
                                    )}
                                </div>
                            </motion.div>
                        ))}
                    </AnimatePresence>

                    {/* Typing indicator */}
                    {loading && (
                        <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
                            <div style={{ width: '36px', height: '36px', borderRadius: '11px', background: 'rgba(139,92,246,0.18)', border: '1px solid rgba(139,92,246,0.28)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                                <BrainCircuit size={16} color="#a78bfa" />
                            </div>
                            <div className="bubble-bot" style={{ padding: '14px 20px', borderRadius: '18px 18px 18px 0', display: 'flex', gap: '5px', alignItems: 'center' }}>
                                {[0, 0.2, 0.4].map((d, i) => <div key={i} className="typing-dot" style={{ width: '8px', height: '8px', background: 'rgba(139,92,246,0.7)', borderRadius: '50%', animationDelay: `${d}s` }} />)}
                            </div>
                        </motion.div>
                    )}
                    <div ref={messagesEndRef} />
                </div>

                {/* Input Bar */}
                <div style={{ padding: '16px 20px', borderTop: '1px solid rgba(255,255,255,0.06)', background: 'rgba(255,255,255,0.01)' }}>
                    <form onSubmit={handleSend} style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
                        {/* Mic button */}
                        <button type="button" title="Voice input" style={{ width: '44px', height: '44px', borderRadius: '13px', background: 'rgba(255,255,255,0.04)', border: '1px solid rgba(255,255,255,0.08)', display: 'flex', alignItems: 'center', justifyContent: 'center', cursor: 'pointer', color: '#6b7280', flexShrink: 0 }}>
                            <Mic size={17} />
                        </button>
                        {/* Text input */}
                        <input
                            value={input}
                            onChange={e => setInput(e.target.value)}
                            placeholder="Ask anything about exams, admissions, fees…"
                            className="input-glow"
                            style={{ flex: 1, background: 'rgba(255,255,255,0.04)', border: '1px solid rgba(255,255,255,0.08)', borderRadius: '14px', padding: '13px 20px', color: '#f1f0f7', fontSize: '14px', outline: 'none' }}
                        />
                        {/* Send button */}
                        <button
                            type="submit"
                            disabled={loading || !input.trim()}
                            className="btn-primary"
                            style={{ width: '44px', height: '44px', borderRadius: '13px', display: 'flex', alignItems: 'center', justifyContent: 'center', cursor: (loading || !input.trim()) ? 'not-allowed' : 'pointer', flexShrink: 0, opacity: (loading || !input.trim()) ? 0.5 : 1 }}
                        >
                            <Send size={17} />
                        </button>
                    </form>
                </div>
            </div>

            {/* ── XAI PANEL (desktop) ── */}
            <div style={{ width: '300px', borderRadius: '24px', border: '1px solid rgba(255,255,255,0.07)', background: 'linear-gradient(160deg, rgba(15,12,30,0.92) 0%, rgba(6,6,8,0.98) 100%)', overflow: 'hidden', display: 'flex', flexDirection: 'column', flexShrink: 0 }}
                className="xai-panel-desktop">
                <style>{`@media (max-width: 1023px) { .xai-panel-desktop { display: none !important; } }`}</style>
                <div style={{ padding: '18px 20px', borderBottom: '1px solid rgba(255,255,255,0.06)', background: 'rgba(255,255,255,0.02)' }}>
                    <h3 style={{ fontSize: '13px', fontWeight: 700, color: '#f1f0f7', margin: 0 }}>AI Reasoning</h3>
                    <p style={{ fontSize: '11px', color: '#6b7280', margin: '4px 0 0' }}>Click "View XAI" on any response</p>
                </div>
                <div style={{ flex: 1, overflow: 'hidden' }}>
                    <XaiPanel prediction={selectedPrediction} />
                </div>
            </div>

            {/* ── XAI PANEL MOBILE OVERLAY ── */}
            <AnimatePresence>
                {xaiOpen && (
                    <motion.div
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                        style={{ position: 'fixed', inset: 0, background: 'rgba(0,0,0,0.6)', zIndex: 100, display: 'flex', alignItems: 'flex-end', justifyContent: 'center' }}
                        onClick={() => setXaiOpen(false)}
                    >
                        <motion.div
                            initial={{ y: '100%' }}
                            animate={{ y: 0 }}
                            exit={{ y: '100%' }}
                            onClick={e => e.stopPropagation()}
                            style={{ width: '100%', maxWidth: '480px', maxHeight: '70vh', background: '#0a0812', borderRadius: '24px 24px 0 0', border: '1px solid rgba(255,255,255,0.1)', overflow: 'hidden', position: 'relative' }}
                        >
                            <button onClick={() => setXaiOpen(false)} style={{ position: 'absolute', top: '14px', right: '14px', width: '30px', height: '30px', borderRadius: '99px', background: 'rgba(255,255,255,0.06)', border: 'none', cursor: 'pointer', color: '#9ca3af', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                                <X size={14} />
                            </button>
                            <XaiPanel prediction={selectedPrediction} />
                        </motion.div>
                    </motion.div>
                )}
            </AnimatePresence>
        </div>
    );
};

export default Chatbot;