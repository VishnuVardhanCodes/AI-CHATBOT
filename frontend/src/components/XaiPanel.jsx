import React from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Info, Target, Cpu, Hash, AlertTriangle, Layers, Sparkles, CheckCircle2 } from 'lucide-react';

const XaiPanel = ({ prediction }) => {

    if (!prediction) {
        return (
            <div className="h-full flex flex-col items-center justify-center p-8 text-center space-y-5">
                <div className="w-16 h-16 rounded-2xl icon-gradient flex items-center justify-center opacity-40">
                    <Info size={28} className="text-violet-400" />
                </div>
                <div>
                    <p className="font-semibold text-gray-400 mb-1">No Analysis Yet</p>
                    <p className="text-gray-600 text-sm leading-relaxed">
                        Send a message to the chatbot to see live AI explainability data here.
                    </p>
                </div>
                <div className="flex flex-wrap gap-2 justify-center opacity-30">
                    {['Intent', 'Confidence', 'Keywords', 'Reasoning'].map(tag => (
                        <span key={tag} className="px-2.5 py-1 rounded-full glass text-[10px] text-gray-400 border border-white/10">
                            {tag}
                        </span>
                    ))}
                </div>
            </div>
        );
    }

    const intent = prediction.detected_intent;
    const confidence = prediction.confidence_score;
    const keywords = prediction.keywords_detected || [];
    const reasoning = prediction.reasoning;
    const dataSource = prediction.data_source;

    const isLowConfidence = confidence < 0.6;
    const isHighConfidence = confidence >= 0.85;

    const confidenceColor = isHighConfidence
        ? 'text-emerald-400'
        : isLowConfidence
            ? 'text-orange-400'
            : 'text-violet-400';

    const barColor = isHighConfidence
        ? 'from-emerald-500 to-teal-400'
        : isLowConfidence
            ? 'from-orange-500 to-amber-400'
            : 'from-violet-500 to-indigo-400';

    return (
        <AnimatePresence mode="wait">
            <motion.div
                key={intent}
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -20 }}
                transition={{ duration: 0.4, ease: [0.4, 0, 0.2, 1] }}
                className="h-full flex flex-col overflow-y-auto scrollbar-hide"
            >
                {/* Header */}
                <div className="px-5 py-5 border-b border-white/[0.06] flex items-center gap-3">
                    <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-violet-600 to-indigo-700 flex items-center justify-center shadow-lg shadow-violet-500/30">
                        <Cpu className="text-white" size={18} />
                    </div>
                    <div>
                        <h3 className="font-bold text-sm text-white">Explainability Layer</h3>
                        <p className="text-[10px] text-violet-400 font-medium flex items-center gap-1">
                            <Sparkles size={9} /> Live Model Analysis
                        </p>
                    </div>
                </div>

                <div className="flex-1 p-5 space-y-6 overflow-y-auto scrollbar-hide">
                    {/* Confidence Score */}
                    <div className="space-y-3">
                        <div className="flex justify-between items-center">
                            <span className="text-xs font-semibold text-gray-400 uppercase tracking-widest">Confidence</span>
                            <span className={`text-2xl font-black ${confidenceColor}`}>
                                {(confidence * 100).toFixed(1)}%
                            </span>
                        </div>

                        {/* Progress bar */}
                        <div className="h-2.5 w-full bg-white/[0.06] rounded-full overflow-hidden">
                            <motion.div
                                initial={{ width: 0 }}
                                animate={{ width: `${confidence * 100}%` }}
                                transition={{ duration: 0.8, ease: [0.4, 0, 0.2, 1] }}
                                className={`h-full bg-gradient-to-r ${barColor} rounded-full relative`}
                            >
                                <div className="absolute right-0 top-0 bottom-0 w-3 bg-white/30 blur-sm rounded-full" />
                            </motion.div>
                        </div>

                        {isLowConfidence ? (
                            <div className="flex gap-2 items-start p-3 bg-orange-500/10 border border-orange-500/20 rounded-xl">
                                <AlertTriangle size={14} className="text-orange-400 mt-0.5 shrink-0" />
                                <p className="text-[10px] text-orange-200 leading-relaxed">
                                    High uncertainty detected. Consider verifying with official sources.
                                </p>
                            </div>
                        ) : isHighConfidence ? (
                            <div className="flex gap-2 items-start p-3 bg-emerald-500/10 border border-emerald-500/20 rounded-xl">
                                <CheckCircle2 size={14} className="text-emerald-400 mt-0.5 shrink-0" />
                                <p className="text-[10px] text-emerald-200 leading-relaxed">
                                    High confidence response. AI is reliable on this topic.
                                </p>
                            </div>
                        ) : null}
                    </div>

                    {/* Intent */}
                    <div className="space-y-3">
                        <div className="flex items-center gap-2 text-xs font-semibold text-gray-400 uppercase tracking-widest">
                            <Target size={12} className="text-violet-400" /> Intent
                        </div>
                        <div className="p-3.5 rounded-xl border border-violet-500/20 bg-violet-500/[0.08] flex justify-between items-center">
                            <span className="font-mono text-sm text-violet-300 font-bold">{intent}</span>
                            <span className="text-[9px] bg-white/10 px-2 py-1 rounded-full uppercase text-gray-400 font-semibold tracking-widest">
                                Logistic
                            </span>
                        </div>
                    </div>

                    {/* Keywords */}
                    {keywords.length > 0 && (
                        <div className="space-y-3">
                            <div className="flex items-center gap-2 text-xs font-semibold text-gray-400 uppercase tracking-widest">
                                <Hash size={12} className="text-indigo-400" /> Key Features
                            </div>
                            <div className="flex flex-wrap gap-2">
                                {keywords.map((k, i) => (
                                    <motion.span
                                        key={i}
                                        initial={{ opacity: 0, scale: 0.8 }}
                                        animate={{ opacity: 1, scale: 1 }}
                                        transition={{ delay: i * 0.06 }}
                                        className="px-3 py-1.5 rounded-full text-xs font-medium border transition-all"
                                        style={{
                                            background: `hsla(${260 + i * 30}, 70%, 50%, 0.1)`,
                                            borderColor: `hsla(${260 + i * 30}, 70%, 50%, 0.25)`,
                                            color: `hsl(${260 + i * 30}, 80%, 75%)`,
                                        }}
                                    >
                                        {k}
                                    </motion.span>
                                ))}
                            </div>
                        </div>
                    )}

                    {/* Reasoning */}
                    {reasoning && (
                        <div className="space-y-3">
                            <div className="flex items-center gap-2 text-xs font-semibold text-gray-400 uppercase tracking-widest">
                                <Layers size={12} className="text-cyan-400" /> Model Reasoning
                            </div>
                            <div className="p-4 rounded-xl border border-violet-500/15 bg-gradient-to-br from-violet-500/[0.06] to-indigo-500/[0.06]">
                                <p className="text-xs leading-relaxed text-gray-300 italic">"{reasoning}"</p>
                            </div>
                        </div>
                    )}
                </div>

                {/* Footer */}
                <div className="px-5 py-4 border-t border-white/[0.06] mt-auto">
                    <div className="flex justify-between text-[10px] text-gray-600 font-mono">
                        <span>src: {dataSource}</span>
                        <span className="text-violet-500">• Live</span>
                    </div>
                </div>
            </motion.div>
        </AnimatePresence>
    );
};

export default XaiPanel;