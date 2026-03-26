import React from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
    Info, Target, Cpu, Hash, AlertTriangle,
    Layers, Sparkles, CheckCircle2, BrainCircuit, X
} from 'lucide-react';


const XaiPanel = ({ prediction, onClose }) => {
    if (!prediction) {
        return (
            <div style={{ height: '100%', display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', padding: '40px 24px', textAlign: 'center', gap: '20px', background: '#ffffff', borderRadius: '24px', border: '1px solid rgba(0,0,0,0.06)' }}>
                <div style={{ width: '60px', height: '60px', borderRadius: '18px', background: 'rgba(124,58,237,0.08)', border: '1px solid rgba(124,58,237,0.15)', display: 'flex', alignItems: 'center', justifyContent: 'center', opacity: 0.8 }}>
                    <Info size={26} color="#7c3aed" />
                </div>
                <div>
                    <p style={{ fontWeight: 700, color: '#1e293b', margin: '0 0 8px', fontSize: '15px' }}>No Analysis Yet</p>
                    <p style={{ color: '#64748b', fontSize: '12px', lineHeight: 1.6, margin: 0 }}>Send a message to see live AI explainability data here.</p>
                </div>
                <div style={{ display: 'flex', flexWrap: 'wrap', gap: '6px', justifyContent: 'center', opacity: 0.6 }}>
                    {['Intent', 'Confidence', 'Keywords', 'Reasoning'].map(tag => (
                        <span key={tag} style={{ padding: '4px 10px', borderRadius: '99px', background: '#f8fafc', border: '1px solid rgba(0,0,0,0.06)', fontSize: '10px', color: '#64748b', fontWeight: 600 }}>{tag}</span>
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
    const confidenceColor = isHigh ? '#10b981' : isLow ? '#f97316' : '#7c3aed';
    const barGradient = isHigh ? 'linear-gradient(90deg, #10b981, #34d399)' : isLow ? 'linear-gradient(90deg, #f97316, #fbbf24)' : 'linear-gradient(90deg, #7c3aed, #4f46e5)';

    return (
        <AnimatePresence mode="wait">
            <motion.div
                key={intent}
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -20 }}
                transition={{ duration: 0.4 }}
                style={{ height: '100%', display: 'flex', flexDirection: 'column', overflowY: 'auto', background: '#ffffff', borderRadius: '24px', border: '1px solid rgba(0,0,0,0.06)', boxShadow: '0 10px 40px rgba(0,0,0,0.04)' }}
            >
                {/* Header */}
                <div style={{ padding: '18px 20px', borderBottom: '1px solid rgba(0,0,0,0.04)', display: 'flex', alignItems: 'center', gap: '12px', background: '#ffffff', position: 'sticky', top: 0, zIndex: 10 }}>
                    <div style={{ width: '38px', height: '38px', borderRadius: '11px', background: 'linear-gradient(135deg,#7c3aed,#6d28d9)', display: 'flex', alignItems: 'center', justifyContent: 'center', boxShadow: '0 4px 14px rgba(124,58,237,0.3)' }}>
                        <Cpu size={17} color="#fff" />
                    </div>
                    <div style={{ flex: 1 }}>
                        <div style={{ fontWeight: 800, fontSize: '13px', color: '#1e293b' }}>Explainability Layer</div>
                        <div style={{ fontSize: '10px', color: '#7c3aed', fontWeight: 700, display: 'flex', alignItems: 'center', gap: '4px' }}>
                            <Sparkles size={8} /> Live Model Analysis
                        </div>
                    </div>
                    {onClose && (
                        <button onClick={onClose} style={{ padding: '8px', borderRadius: '8px', border: 'none', background: '#f8fafc', color: '#94a3b8', cursor: 'pointer' }}>
                            <X size={16} />
                        </button>
                    )}
                </div>

                <div style={{ flex: 1, overflowY: 'auto', padding: '20px', display: 'flex', flexDirection: 'column', gap: '24px' }}>
                    {/* Confidence */}
                    <div>
                        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '10px' }}>
                            <span style={{ fontSize: '10px', fontWeight: 800, color: '#94a3b8', textTransform: 'uppercase', letterSpacing: '1.5px' }}>Confidence</span>
                            <span style={{ fontSize: '24px', fontWeight: 900, color: confidenceColor }}>{(confidence * 100).toFixed(1)}%</span>
                        </div>
                        <div style={{ height: '8px', background: '#f1f5f9', borderRadius: '99px', overflow: 'hidden' }}>
                            <motion.div
                                initial={{ width: 0 }}
                                animate={{ width: `${confidence * 100}%` }}
                                transition={{ duration: 0.9, ease: [0.4, 0, 0.2, 1] }}
                                style={{ height: '100%', borderRadius: '99px', background: barGradient, position: 'relative' }}
                            />
                        </div>
                        {isLow && (
                            <div style={{ display: 'flex', gap: '8px', alignItems: 'flex-start', marginTop: '12px', padding: '12px', borderRadius: '12px', background: '#fff7ed', border: '1px solid #ffedd5' }}>
                                <AlertTriangle size={14} color="#f97316" style={{ flexShrink: 0, marginTop: '1px' }} />
                                <p style={{ fontSize: '11px', color: '#9a3412', lineHeight: 1.5, margin: 0, fontWeight: 500 }}>High uncertainty. Verify with official sources.</p>
                            </div>
                        )}
                        {isHigh && (
                            <div style={{ display: 'flex', gap: '8px', alignItems: 'flex-start', marginTop: '12px', padding: '12px', borderRadius: '12px', background: '#f0fdf4', border: '1px solid #dcfce7' }}>
                                <CheckCircle2 size={14} color="#10b981" style={{ flexShrink: 0, marginTop: '1px' }} />
                                <p style={{ fontSize: '11px', color: '#166534', lineHeight: 1.5, margin: 0, fontWeight: 500 }}>High confidence — reliable response.</p>
                            </div>
                        )}
                    </div>

                    {/* Intent */}
                    <div>
                        <div style={{ display: 'flex', alignItems: 'center', gap: '6px', marginBottom: '10px' }}>
                            <Target size={12} color="#7c3aed" />
                            <span style={{ fontSize: '10px', fontWeight: 800, color: '#94a3b8', textTransform: 'uppercase', letterSpacing: '1.5px' }}>Detected Intent</span>
                        </div>
                        <div style={{ padding: '14px', borderRadius: '14px', background: '#f8fafc', border: '1px solid rgba(0,0,0,0.06)', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                            <span style={{ fontFamily: 'monospace', fontSize: '14px', fontWeight: 800, color: '#1e293b' }}>{intent}</span>
                            <span style={{ fontSize: '10px', background: '#ffffff', color: '#7c3aed', padding: '3px 10px', borderRadius: '8px', fontWeight: 700, border: '1px solid rgba(124,58,237,0.1)' }}>RF-Engine</span>
                        </div>
                    </div>

                    {/* Keywords */}
                    {keywords.length > 0 && (
                        <div>
                            <div style={{ display: 'flex', alignItems: 'center', gap: '6px', marginBottom: '10px' }}>
                                <Hash size={12} color="#4f46e5" />
                                <span style={{ fontSize: '10px', fontWeight: 800, color: '#94a3b8', textTransform: 'uppercase', letterSpacing: '1.5px' }}>Significant Tokens</span>
                            </div>
                            <div style={{ display: 'flex', flexWrap: 'wrap', gap: '8px' }}>
                                {keywords.map((k, i) => (
                                    <motion.span
                                        key={i}
                                        initial={{ opacity: 0, scale: 0.8 }}
                                        animate={{ opacity: 1, scale: 1 }}
                                        transition={{ delay: i * 0.05 }}
                                        style={{ padding: '6px 14px', borderRadius: '10px', fontSize: '11px', fontWeight: 700, background: '#ffffff', border: '1px solid rgba(0,0,0,0.06)', color: '#4f46e5', boxShadow: '0 2px 4px rgba(0,0,0,0.02)' }}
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
                            <div style={{ display: 'flex', alignItems: 'center', gap: '6px', marginBottom: '12px' }}>
                                <Sparkles size={12} color="#d946ef" />
                                <span style={{ fontSize: '10px', fontWeight: 800, color: '#94a3b8', textTransform: 'uppercase', letterSpacing: '1.5px' }}>Local Feature Importance</span>
                            </div>
                            <div style={{ display: 'flex', flexDirection: 'column', gap: '10px', background: '#f8fafc', padding: '16px', borderRadius: '16px', border: '1px solid rgba(0,0,0,0.04)' }}>
                                {lime_explanation.map((item, idx) => (
                                    <div key={idx} style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
                                        <span style={{ fontSize: '11px', fontWeight: 600, color: '#64748b', width: '70px', overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>{item.word}</span>
                                        <div style={{ flex: 1, height: '6px', background: '#e2e8f0', borderRadius: '99px', overflow: 'hidden' }}>
                                            <motion.div
                                                initial={{ width: 0 }}
                                                animate={{ width: `${Math.min(Math.abs(item.weight) * 300, 100)}%` }}
                                                style={{ height: '100%', borderRadius: '99px', background: item.weight > 0 ? '#10b981' : '#f43f5e' }}
                                            />
                                        </div>
                                        <span style={{ fontSize: '10px', fontWeight: 800, color: item.weight > 0 ? '#10b981' : '#f43f5e' }}>{item.weight > 0 ? '+' : ''}{(item.weight * 100).toFixed(1)}</span>
                                    </div>
                                ))}
                            </div>
                        </div>
                    )}

                    {/* Reasoning */}
                    {reasoning && (
                        <div>
                            <div style={{ display: 'flex', alignItems: 'center', gap: '6px', marginBottom: '10px' }}>
                                <Layers size={12} color="#06b6d4" />
                                <span style={{ fontSize: '10px', fontWeight: 800, color: '#94a3b8', textTransform: 'uppercase', letterSpacing: '1.5px' }}>Model Reasoning</span>
                            </div>
                            <div style={{ padding: '16px', borderRadius: '16px', background: '#f8fafc', border: '1px solid rgba(0,0,0,0.06)', borderLeft: '4px solid #7c3aed' }}>
                                <p style={{ fontSize: '12px', lineHeight: 1.7, color: '#475569', fontStyle: 'italic', margin: 0 }}>"{reasoning}"</p>
                            </div>
                        </div>
                    )}
                </div>

                {/* Footer */}
                <div style={{ padding: '14px 20px', borderTop: '1px solid rgba(0,0,0,0.04)', display: 'flex', justifyContent: 'space-between', background: '#f8fafc' }}>
                    <span style={{ fontSize: '10px', color: '#94a3b8', fontWeight: 600, fontFamily: 'monospace' }}>DS: {dataSource}</span>
                    <span style={{ fontSize: '10px', color: '#10b981', fontWeight: 800, display: 'flex', alignItems: 'center', gap: '4px' }}>
                        <div style={{ width: '6px', height: '6px', borderRadius: '50%', background: '#10b981' }} />
                        Real-time Explanation
                    </span>
                </div>
            </motion.div>
        </AnimatePresence>
    );
};

export default XaiPanel;