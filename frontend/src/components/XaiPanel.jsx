import React from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
    Info, Target, Cpu, Hash, AlertTriangle,
    Layers, Sparkles, CheckCircle2, BrainCircuit
} from 'lucide-react';

const XaiPanel = ({ prediction }) => {
    if (!prediction) {
        return (
            <div style={{ height: '100%', display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', padding: '40px 24px', textAlign: 'center', gap: '20px' }}>
                <div style={{ width: '60px', height: '60px', borderRadius: '18px', background: 'rgba(139,92,246,0.1)', border: '1px solid rgba(139,92,246,0.2)', display: 'flex', alignItems: 'center', justifyContent: 'center', opacity: 0.6 }}>
                    <Info size={26} color="#8b5cf6" />
                </div>
                <div>
                    <p style={{ fontWeight: 600, color: '#6b7280', margin: '0 0 8px', fontSize: '14px' }}>No Analysis Yet</p>
                    <p style={{ color: '#374151', fontSize: '12px', lineHeight: 1.6, margin: 0 }}>Send a message to see live AI explainability data here.</p>
                </div>
                <div style={{ display: 'flex', flexWrap: 'wrap', gap: '6px', justifyContent: 'center', opacity: 0.3 }}>
                    {['Intent', 'Confidence', 'Keywords', 'Reasoning'].map(tag => (
                        <span key={tag} style={{ padding: '4px 10px', borderRadius: '99px', background: 'rgba(255,255,255,0.04)', border: '1px solid rgba(255,255,255,0.08)', fontSize: '10px', color: '#6b7280' }}>{tag}</span>
                    ))}
                </div>
            </div>
        );
    }

    const {
        detected_intent: intent,
        confidence_score: confidence,
        keywords_detected: keywords = [],
        reasoning,
        data_source: dataSource,
        lime_explanation = [],
        shap_explanation = []
    } = prediction;
    const isLow = confidence < 0.6;
    const isHigh = confidence >= 0.85;
    const confidenceColor = isHigh ? '#34d399' : isLow ? '#fb923c' : '#a78bfa';
    const barGradient = isHigh ? 'linear-gradient(90deg, #10b981, #14b8a6)' : isLow ? 'linear-gradient(90deg, #f97316, #fbbf24)' : 'linear-gradient(90deg, #8b5cf6, #6366f1)';

    return (
        <AnimatePresence mode="wait">
            <motion.div
                key={intent}
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -20 }}
                transition={{ duration: 0.4 }}
                style={{ height: '100%', display: 'flex', flexDirection: 'column', overflowY: 'auto', scrollbarWidth: 'thin', scrollbarColor: 'rgba(139,92,246,0.3) transparent' }}
            >
                {/* Header */}
                <div style={{ padding: '18px 20px', borderBottom: '1px solid rgba(255,255,255,0.06)', display: 'flex', alignItems: 'center', gap: '12px', background: 'rgba(255,255,255,0.02)' }}>
                    <div style={{ width: '38px', height: '38px', borderRadius: '11px', background: 'linear-gradient(135deg,#8b5cf6,#6d28d9)', display: 'flex', alignItems: 'center', justifyContent: 'center', boxShadow: '0 4px 14px rgba(139,92,246,0.3)' }}>
                        <Cpu size={17} color="#fff" />
                    </div>
                    <div>
                        <div style={{ fontWeight: 700, fontSize: '13px', color: '#f1f0f7' }}>Explainability Layer</div>
                        <div style={{ fontSize: '10px', color: '#a78bfa', fontWeight: 600, display: 'flex', alignItems: 'center', gap: '4px' }}>
                            <Sparkles size={8} /> Live Model Analysis
                        </div>
                    </div>
                </div>

                <div style={{ flex: 1, overflowY: 'auto', padding: '20px', display: 'flex', flexDirection: 'column', gap: '20px' }}>
                    {/* Confidence */}
                    <div>
                        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '10px' }}>
                            <span style={{ fontSize: '10px', fontWeight: 700, color: '#6b7280', textTransform: 'uppercase', letterSpacing: '2px' }}>Confidence</span>
                            <span style={{ fontSize: '22px', fontWeight: 900, color: confidenceColor }}>{(confidence * 100).toFixed(1)}%</span>
                        </div>
                        <div style={{ height: '10px', background: 'rgba(255,255,255,0.06)', borderRadius: '99px', overflow: 'hidden' }}>
                            <motion.div
                                initial={{ width: 0 }}
                                animate={{ width: `${confidence * 100}%` }}
                                transition={{ duration: 0.9, ease: [0.4, 0, 0.2, 1] }}
                                style={{ height: '100%', borderRadius: '99px', background: barGradient, position: 'relative' }}
                            >
                                <div style={{ position: 'absolute', right: 0, top: 0, bottom: 0, width: '10px', background: 'rgba(255,255,255,0.3)', filter: 'blur(3px)', borderRadius: '99px' }} />
                            </motion.div>
                        </div>
                        {isLow && (
                            <div style={{ display: 'flex', gap: '8px', alignItems: 'flex-start', marginTop: '10px', padding: '10px 12px', borderRadius: '10px', background: 'rgba(249,115,22,0.08)', border: '1px solid rgba(249,115,22,0.2)' }}>
                                <AlertTriangle size={12} color="#fb923c" style={{ flexShrink: 0, marginTop: '1px' }} />
                                <p style={{ fontSize: '10px', color: '#fed7aa', lineHeight: 1.5, margin: 0 }}>High uncertainty. Verify with official sources.</p>
                            </div>
                        )}
                        {isHigh && (
                            <div style={{ display: 'flex', gap: '8px', alignItems: 'flex-start', marginTop: '10px', padding: '10px 12px', borderRadius: '10px', background: 'rgba(16,185,129,0.08)', border: '1px solid rgba(16,185,129,0.2)' }}>
                                <CheckCircle2 size={12} color="#34d399" style={{ flexShrink: 0, marginTop: '1px' }} />
                                <p style={{ fontSize: '10px', color: '#a7f3d0', lineHeight: 1.5, margin: 0 }}>High confidence — reliable response.</p>
                            </div>
                        )}
                    </div>

                    {/* Intent */}
                    <div>
                        <div style={{ display: 'flex', alignItems: 'center', gap: '6px', marginBottom: '10px' }}>
                            <Target size={11} color="#a78bfa" />
                            <span style={{ fontSize: '10px', fontWeight: 700, color: '#6b7280', textTransform: 'uppercase', letterSpacing: '2px' }}>Intent</span>
                        </div>
                        <div style={{ padding: '12px 14px', borderRadius: '12px', background: 'rgba(139,92,246,0.07)', border: '1px solid rgba(139,92,246,0.18)', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                            <span style={{ fontFamily: 'monospace', fontSize: '13px', fontWeight: 700, color: '#c4b5fd' }}>{intent}</span>
                            <span style={{ fontSize: '9px', background: 'rgba(255,255,255,0.08)', color: '#6b7280', padding: '2px 8px', borderRadius: '99px', fontWeight: 700 }}>LogisticReg</span>
                        </div>
                    </div>

                    {/* Keywords */}
                    {keywords.length > 0 && (
                        <div>
                            <div style={{ display: 'flex', alignItems: 'center', gap: '6px', marginBottom: '10px' }}>
                                <Hash size={11} color="#818cf8" />
                                <span style={{ fontSize: '10px', fontWeight: 700, color: '#6b7280', textTransform: 'uppercase', letterSpacing: '2px' }}>Key Features</span>
                            </div>
                            <div style={{ display: 'flex', flexWrap: 'wrap', gap: '7px' }}>
                                {keywords.map((k, i) => (
                                    <motion.span
                                        key={i}
                                        initial={{ opacity: 0, scale: 0.8 }}
                                        animate={{ opacity: 1, scale: 1 }}
                                        transition={{ delay: i * 0.06 }}
                                        style={{ padding: '5px 12px', borderRadius: '99px', fontSize: '11px', fontWeight: 600, background: `hsla(${260 + i * 30}, 70%, 50%, 0.1)`, border: `1px solid hsla(${260 + i * 30}, 70%, 50%, 0.25)`, color: `hsl(${260 + i * 30}, 80%, 75%)` }}
                                    >
                                        {k}
                                    </motion.span>
                                ))}
                            </div>
                        </div>
                    )}

                    {/* LIME Attribution */}
                    {lime_explanation.length > 0 && (
                        <div>
                            <div style={{ display: 'flex', alignItems: 'center', gap: '6px', marginBottom: '10px' }}>
                                <Sparkles size={11} color="#e879f9" />
                                <span style={{ fontSize: '10px', fontWeight: 700, color: '#6b7280', textTransform: 'uppercase', letterSpacing: '2px' }}>Local (LIME)</span>
                            </div>
                            <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
                                {lime_explanation.map((item, idx) => (
                                    <div key={idx} style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
                                        <span style={{ fontSize: '11px', color: '#9ca3af', width: '60px', overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>{item.word}</span>
                                        <div style={{ flex: 1, height: '6px', background: 'rgba(255,255,255,0.05)', borderRadius: '99px', overflow: 'hidden' }}>
                                            <motion.div
                                                initial={{ width: 0 }}
                                                animate={{ width: `${Math.min(Math.abs(item.weight) * 300, 100)}%` }}
                                                style={{ height: '100%', borderRadius: '99px', background: item.weight > 0 ? '#10b981' : '#ef4444' }}
                                            />
                                        </div>
                                    </div>
                                ))}
                            </div>
                        </div>
                    )}

                    {/* SHAP Impact */}
                    {shap_explanation.length > 0 && (
                        <div>
                            <div style={{ display: 'flex', alignItems: 'center', gap: '6px', marginBottom: '10px' }}>
                                <BrainCircuit size={11} color="#38bdf8" />
                                <span style={{ fontSize: '10px', fontWeight: 700, color: '#6b7280', textTransform: 'uppercase', letterSpacing: '2px' }}>Global (SHAP)</span>
                            </div>
                            <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
                                {shap_explanation.map((item, idx) => (
                                    <div key={idx} style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
                                        <span style={{ fontSize: '11px', color: '#9ca3af', width: '60px', overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>{item.feature}</span>
                                        <div style={{ flex: 1, height: '6px', background: 'rgba(255,255,255,0.05)', borderRadius: '99px', overflow: 'hidden' }}>
                                            <motion.div
                                                initial={{ width: 0 }}
                                                animate={{ width: `${Math.min(Math.abs(item.value) * 150, 100)}%` }}
                                                style={{ height: '100%', borderRadius: '99px', background: item.value > 0 ? '#3b82f6' : '#eab308' }}
                                            />
                                        </div>
                                    </div>
                                ))}
                            </div>
                        </div>
                    )}

                    {/* Reasoning */}
                    {reasoning && (
                        <div>
                            <div style={{ display: 'flex', alignItems: 'center', gap: '6px', marginBottom: '10px' }}>
                                <Layers size={11} color="#22d3ee" />
                                <span style={{ fontSize: '10px', fontWeight: 700, color: '#6b7280', textTransform: 'uppercase', letterSpacing: '2px' }}>Reasoning</span>
                            </div>
                            <div style={{ padding: '14px', borderRadius: '12px', background: 'linear-gradient(135deg, rgba(139,92,246,0.06), rgba(99,102,241,0.04))', border: '1px solid rgba(139,92,246,0.14)' }}>
                                <p style={{ fontSize: '12px', lineHeight: 1.65, color: '#d1d5db', fontStyle: 'italic', margin: 0 }}>"{reasoning}"</p>
                            </div>
                        </div>
                    )}
                </div>

                {/* Footer */}
                <div style={{ padding: '12px 20px', borderTop: '1px solid rgba(255,255,255,0.05)', display: 'flex', justifyContent: 'space-between' }}>
                    <span style={{ fontSize: '10px', color: '#374151', fontFamily: 'monospace' }}>src: {dataSource}</span>
                    <span style={{ fontSize: '10px', color: '#8b5cf6', fontWeight: 700 }}>● Live</span>
                </div>
            </motion.div>
        </AnimatePresence>
    );
};

export default XaiPanel;