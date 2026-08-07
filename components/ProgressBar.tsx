import React from 'react';

interface ProgressBarProps {
  current: number;
  target: number;
}

export const ProgressBar: React.FC<ProgressBarProps> = ({ current, target }) => {
  const safeTarget = Math.max(1, target);
  const safeCurrent = Math.min(current, safeTarget);
  const percentage = Math.round((safeCurrent / safeTarget) * 100);
  const isComplete = percentage >= 100;

  return (
    <div className="w-full max-w-md px-4 pointer-events-none z-20">
      <div className="bg-[#090d16]/90 backdrop-blur-md border border-cyan-500/30 rounded-2xl p-2.5 px-4 shadow-[0_0_20px_rgba(14,165,233,0.15)] flex flex-col gap-1.5">
        <div className="flex items-center justify-between text-xs md:text-sm font-semibold tracking-wide">
          <div className="flex items-center gap-1.5 text-cyan-200">
            <span className="text-sm">🐾</span>
            <span>Coverage</span>
          </div>
          <div className="flex items-center gap-2 font-mono">
            <span className="text-white font-bold">{safeCurrent}</span>
            <span className="text-white/40">/</span>
            <span className="text-cyan-400 font-bold">{safeTarget}</span>
            <span className={`text-[11px] px-2 py-0.5 rounded-full font-sans font-bold transition-colors ${
              isComplete 
                ? 'bg-emerald-500/20 text-emerald-300 border border-emerald-400/40 animate-pulse' 
                : 'bg-cyan-500/10 text-cyan-300 border border-cyan-400/20'
            }`}>
              {percentage}%
            </span>
          </div>
        </div>

        {/* Outer Bar Track */}
        <div className="relative w-full h-3 bg-slate-900/90 rounded-full overflow-hidden p-0.5 border border-white/10 shadow-inner">
          {/* Inner Animated Progress Fill */}
          <div
            className={`h-full rounded-full transition-all duration-300 ease-out relative ${
              isComplete
                ? 'bg-gradient-to-r from-emerald-400 via-teal-300 to-cyan-400 shadow-[0_0_12px_rgba(52,211,153,0.8)]'
                : 'bg-gradient-to-r from-cyan-500 via-blue-500 to-purple-500 shadow-[0_0_10px_rgba(56,189,248,0.6)]'
            }`}
            style={{ width: `${percentage}%` }}
          >
            {/* Shimmer Effect */}
            <div className="absolute inset-0 bg-[linear-gradient(90deg,transparent,rgba(255,255,255,0.4),transparent)] animate-[shimmer_2s_infinite]" />
          </div>
        </div>
      </div>
    </div>
  );
};

export default ProgressBar;
