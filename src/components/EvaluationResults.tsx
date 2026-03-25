import React from 'react';
import { motion } from 'motion/react';
import { EvaluationResult } from '../types';
import { Copy, ArrowRight, TrendingUp, TrendingDown, Minus } from 'lucide-react';

interface EvaluationResultsProps {
  result: EvaluationResult;
  previousResult?: EvaluationResult;
}

export const EvaluationResults: React.FC<EvaluationResultsProps> = ({ result, previousResult }) => {
  const copyFeedback = () => {
    const text = `
Pitch Evaluation: ${result.overall_grade}
Verdict: ${result.verdict}

Scores:
Clarity: ${result.scores.clarity}/10
Problem: ${result.scores.problem}/10
Market: ${result.scores.market}/10
Excitement: ${result.scores.excitement}/10
Credibility: ${result.scores.credibility}/10

Top Improvement: ${result.top_improvement}
    `.trim();
    navigator.clipboard.writeText(text);
  };

  const ScoreLine = ({ label, score, prevScore, index }: { label: string, score: number, prevScore?: number, index: number }) => {
    const diff = prevScore !== undefined ? score - prevScore : 0;
    
    return (
      <motion.div 
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ delay: index * 0.1 }}
        className="py-10 group border-b border-ink/5 last:border-0"
      >
        <div className="flex justify-between items-end mb-6">
          <div className="flex flex-col gap-2">
            <span className="uppercase text-[10px] font-mono tracking-[0.4em] text-muted">{label}</span>
            {prevScore !== undefined && (
              <div className={`flex items-center gap-1 text-[10px] font-mono ${diff > 0 ? 'text-success' : diff < 0 ? 'text-danger' : 'text-muted'}`}>
                {diff > 0 ? <TrendingUp size={10} /> : diff < 0 ? <TrendingDown size={10} /> : <Minus size={10} />}
                <span>{diff > 0 ? `+${diff}` : diff} Evolution</span>
              </div>
            )}
          </div>
          <div className="flex items-baseline gap-2">
            <span className="text-6xl font-display italic leading-none group-hover:text-accent transition-colors duration-500">{score}</span>
            <span className="text-[10px] font-mono text-muted uppercase tracking-tighter">/ 10</span>
          </div>
        </div>
        <div className="h-[3px] bg-ink/5 w-full relative overflow-hidden rounded-full">
          <motion.div
            initial={{ width: 0 }}
            whileInView={{ width: `${score * 10}%` }}
            viewport={{ once: true }}
            transition={{ duration: 1.5, ease: [0.22, 1, 0.36, 1], delay: index * 0.1 }}
            className={`h-full absolute left-0 top-0 rounded-full ${score >= 8 ? 'bg-success' : score >= 5 ? 'bg-accent' : 'bg-danger'}`}
          >
            <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/20 to-transparent animate-shimmer" />
          </motion.div>
        </div>
        <p className="mt-8 text-lg text-muted leading-relaxed max-w-2xl font-serif italic opacity-80 group-hover:opacity-100 transition-opacity">
          {result.feedback[label.toLowerCase() as keyof typeof result.feedback]}
        </p>
      </motion.div>
    );
  };

  return (
    <div className="w-full space-y-24">
      {/* Top Section: Verdict & Grade */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
        <div className="lg:col-span-8 space-y-12">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="relative"
          >
            <span className="text-8xl font-display italic float-left mr-6 mt-2 text-accent leading-[0.8]">
              {result.verdict.charAt(0)}
            </span>
            <h2 className="text-6xl md:text-8xl font-display italic leading-[0.9] tracking-tighter">
              {result.verdict.slice(1)}
            </h2>
          </motion.div>
          
          <div className="flex flex-wrap items-center gap-8">
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              onClick={copyFeedback}
              className="group flex items-center gap-4 text-[10px] font-mono uppercase tracking-[0.4em] bg-accent text-paper px-8 py-4 shadow-[0_0_30px_rgba(99,102,241,0.3)] hover:brightness-110 transition-all"
            >
              <Copy size={14} />
              <span>Export Analysis</span>
            </motion.button>
            <div className="h-6 w-[1px] bg-ink/10 hidden sm:block" />
            <div className="text-[10px] font-mono uppercase tracking-[0.4em] text-muted">
              Report ID: {Math.random().toString(36).substring(7).toUpperCase()}
            </div>
          </div>
        </div>
        
        <motion.div 
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          className="lg:col-span-4 glass p-12 flex flex-col items-center justify-center aspect-square relative overflow-hidden group hover:border-accent/40 transition-all duration-700"
        >
          <div className="absolute inset-0 opacity-5 pointer-events-none">
            <div className="absolute top-0 left-0 w-full h-full border-[40px] border-accent rotate-45 scale-150" />
          </div>
          <span className="text-[11px] font-mono uppercase tracking-[0.5em] mb-6 opacity-40 z-10">Institutional Grade</span>
          <span className="text-[14rem] font-display leading-none z-10 group-hover:scale-110 group-hover:text-accent transition-all duration-1000 ease-out">{result.overall_grade}</span>
          <div className="absolute bottom-10 text-[9px] font-mono uppercase tracking-[0.3em] opacity-30 z-10">Market Sentiment Analysis</div>
        </motion.div>
      </div>

      {/* Middle Section: Detailed Scores */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-x-24 gap-y-12">
        <div className="space-y-4">
          <ScoreLine label="Clarity" score={result.scores.clarity} prevScore={previousResult?.scores.clarity} index={0} />
          <ScoreLine label="Problem" score={result.scores.problem} prevScore={previousResult?.scores.problem} index={1} />
          <ScoreLine label="Market" score={result.scores.market} prevScore={previousResult?.scores.market} index={2} />
        </div>
        <div className="space-y-4">
          <ScoreLine label="Excitement" score={result.scores.excitement} prevScore={previousResult?.scores.excitement} index={3} />
          <ScoreLine label="Credibility" score={result.scores.credibility} prevScore={previousResult?.scores.credibility} index={4} />
          
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.6 }}
            className="pt-12"
          >
            <div className="p-8 border border-accent/30 bg-accent/5 relative group">
              <div className="absolute -top-3 left-6 bg-paper px-3 text-[10px] font-mono uppercase tracking-widest text-accent">
                Critical Improvement
              </div>
              <p className="text-2xl font-serif italic leading-relaxed text-ink/90">
                "{result.top_improvement}"
              </p>
              <div className="mt-6 flex items-center gap-2 text-[10px] font-mono uppercase tracking-widest text-muted">
                <ArrowRight size={12} className="text-accent" />
                <span>Focus here for maximum impact</span>
              </div>
            </div>
          </motion.div>
        </div>
      </div>

      {/* Bottom Section: Comparison */}
      {previousResult && (
        <motion.div 
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          className="bg-accent/5 border border-accent/20 p-12 border-l-[12px] border-accent"
        >
          <div className="flex items-center gap-4 mb-8">
            <div className="p-2 bg-accent text-paper rounded-full">
              <TrendingUp size={20} />
            </div>
            <h3 className="text-xs font-mono uppercase tracking-[0.3em]">Iteration Intelligence</h3>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
            <div className="space-y-2">
              <span className="text-[9px] font-mono uppercase tracking-widest opacity-60">Delta</span>
              <div className="text-4xl font-display italic text-accent">
                {result.scores.clarity - previousResult.scores.clarity > 0 ? '+' : ''}
                {result.scores.clarity - previousResult.scores.clarity} Clarity
              </div>
            </div>
            <div className="col-span-2">
              <p className="text-lg font-serif italic leading-relaxed opacity-90">
                Your narrative is crystallizing. The shift from {previousResult.overall_grade} to {result.overall_grade} reflects a significant reduction in technical jargon and a sharper focus on the {result.scores.problem > previousResult.scores.problem ? "immediate pain point" : "market scale"}.
              </p>
            </div>
          </div>
        </motion.div>
      )}
    </div>
  );
};
