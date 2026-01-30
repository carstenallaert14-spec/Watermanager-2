
import React from 'react';

interface StatsBarProps {
  label: string;
  value: number;
  color: string;
  reverse?: boolean;
}

const StatsBar: React.FC<StatsBarProps> = ({ label, value, color, reverse }) => {
  const percentage = Math.max(0, Math.min(100, value));
  
  return (
    <div className="w-full bg-sky-900/40 backdrop-blur-md p-5 rounded-2xl shadow-inner mb-4 border border-sky-800/50">
      <div className="flex justify-between mb-2 items-center">
        <span className="text-[10px] font-black text-sky-300 uppercase tracking-[0.2em]">{label}</span>
        <span className={`text-xl font-black ${percentage > 80 && !reverse ? 'text-rose-400' : percentage < 20 && reverse ? 'text-rose-400' : 'text-sky-100'}`}>
          {percentage}%
        </span>
      </div>
      <div className="w-full bg-sky-950 h-3 rounded-full overflow-hidden border border-sky-800/30">
        <div 
          className={`h-full transition-all duration-1000 ease-out shadow-[0_0_10px_rgba(56,189,248,0.2)] ${color}`} 
          style={{ width: `${percentage}%` }}
        ></div>
      </div>
    </div>
  );
};

export default StatsBar;
