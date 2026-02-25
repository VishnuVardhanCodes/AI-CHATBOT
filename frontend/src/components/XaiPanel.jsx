import React from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Info, Target, Cpu, Hash, AlertTriangle, Layers } from 'lucide-react';

const XaiPanel = ({ prediction }) => {
    if (!prediction) {
        return (
            <div className="h-full flex flex-col items-center justify-center p-8 text-center space-y-4 opacity-50">
                <Info size={48} className="text-gray-600" />
                <p className="text-gray-500">Select a message or send a new query to see explainability data.</p>
            </div>
        );
    }

    const { intent, confidence, keywords, reasoning } = prediction;
    const isLowConfidence = confidence < 0.6;

    return (
        <AnimatePresence mode="wait">
            <motion.div
                key={intent}
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -20 }}
                className="h-full flex flex-col p-6 space-y-8 overflow-y-auto"
            >
                <div className="flex items-center gap-3 border-b border-white/5 pb-6">
                    <div className="p-2 bg-primary-ext/10 rounded-lg">
                        <Cpu className="text-primary-ext" size={24} />
                    </div>
                    <div>
                        <h3 className="font-bold text-lg">Explainability Layer</h3>
                        <p className="text-xs text-gray-500">Live Model Analysis</p>
                    </div>
                </div>

                {/* Confidence Progress */}
                <div className="space-y-3">
                    <div className="flex justify-between items-end">
                        <span className="text-sm font-medium text-gray-400">Confidence Score</span>
                        <span className={`text-xl font-bold ${isLowConfidence ? 'text-orange-400' : 'text-primary-ext'}`}>
                            {(confidence * 100).toFixed(1)}%
                        </span>
                    </div>
                    <div className="h-2 w-full bg-white/5 rounded-full overflow-hidden">
                        <motion.div
                            initial={{ width: 0 }}
                            animate={{ width: `${confidence * 100}%` }}
                            className={`h-full ${isLowConfidence ? 'bg-orange-500' : 'bg-primary-ext'}`}
                        />
                    </div>
                    {isLowConfidence && (
                        <div className="flex gap-2 items-center p-3 bg-orange-500/10 border border-orange-500/20 rounded-xl">
                            <AlertTriangle size={16} className="text-orange-500 shrink-0" />
                            <p className="text-[10px] text-orange-200">Warning: High uncertainty detected. Response may require human verification.</p>
                        </div>
                    )}
                </div>

                {/* Intent Detection */}
                <div className="space-y-4">
                    <div className="flex items-center gap-2 text-sm font-medium text-gray-400">
                        <Target size={16} /> Intent Classification
                    </div>
                    <div className="p-4 bg-white/5 rounded-xl border border-white/10 flex justify-between items-center group hover:border-primary-ext/30 transition-colors cursor-default">
                        <span className="font-mono text-primary-ext">{intent}</span>
                        <span className="text-[10px] bg-white/10 px-2 py-0.5 rounded uppercase">LogisticReg</span>
                    </div>
                </div>

                {/* Keywords */}
                <div className="space-y-4">
                    <div className="flex items-center gap-2 text-sm font-medium text-gray-400">
                        <Hash size={16} /> Key Features Detected
                    </div>
                    <div className="flex flex-wrap gap-2">
                        {keywords.map((k, i) => (
                            <span key={i} className="px-3 py-1 bg-white/5 border border-white/10 rounded-full text-xs hover:bg-white/10 transition-colors">
                                {k}
                            </span>
                        ))}
                    </div>
                </div>

                {/* Reasoning */}
                <div className="space-y-4">
                    <div className="flex items-center gap-2 text-sm font-medium text-gray-400">
                        <Layers size={16} /> Model Reasoning
                    </div>
                    <div className="p-4 bg-primary-ext/5 rounded-xl border border-primary-ext/10 text-sm leading-relaxed text-gray-300 italic">
                        "{reasoning}"
                    </div>
                </div>

                {/* Data Source */}
                <div className="mt-auto pt-6 border-t border-white/5">
                    <div className="text-[10px] text-gray-600 flex justify-between">
                        <span>Data Source: Campus_FAQ_v2.csv</span>
                        <span>Last Updated: 2h ago</span>
                    </div>
                </div>
            </motion.div>
        </AnimatePresence>
    );
};

export default XaiPanel;
