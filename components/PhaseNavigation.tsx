import React from 'react';
import { Phase } from '../types';
import { ShieldCheck, Globe, Target, ArrowRight } from 'lucide-react';

interface PhaseNavigationProps {
  currentPhase: Phase;
  setPhase: (p: Phase) => void;
}

const PhaseNavigation: React.FC<PhaseNavigationProps> = ({ currentPhase, setPhase }) => {
  const phases = [
    { id: Phase.INTERNAL, label: '内部分析', sub: '审视自身 (S/W)', icon: ShieldCheck },
    { id: Phase.EXTERNAL, label: '外部分析', sub: '看清战场 (O/T)', icon: Globe },
    { id: Phase.POSITIONING, label: '战略定位', sub: '明确方向 (TOWS)', icon: Target },
  ];

  return (
    <div className="w-full bg-white border-b border-gray-200 px-6 py-4">
      <div className="flex items-center justify-between max-w-4xl mx-auto">
        <div className="flex items-center gap-2">
           <div className="flex bg-gray-100/50 p-1 rounded-xl border border-gray-200/50">
            {phases.map((phase) => {
              const isActive = currentPhase === phase.id;
              const Icon = phase.icon;
              return (
                <button
                  key={phase.id}
                  onClick={() => setPhase(phase.id)}
                  className={`relative flex items-center gap-2 px-4 py-2.5 rounded-lg text-sm font-medium transition-all duration-200 ${
                    isActive
                      ? 'bg-white text-blue-600 shadow-sm ring-1 ring-gray-200'
                      : 'text-gray-500 hover:bg-gray-200/50 hover:text-gray-700'
                  }`}
                >
                  <Icon size={16} className={isActive ? 'text-blue-500' : 'text-gray-400'} />
                  <div className="flex flex-col items-start text-left leading-tight">
                    <span>{phase.label}</span>
                  </div>
                  {isActive && (
                    <div className="absolute -bottom-1 left-1/2 transform -translate-x-1/2 w-1 h-1 bg-blue-500 rounded-full" />
                  )}
                </button>
              );
            })}
           </div>
        </div>
        
        <div className="hidden md:flex items-center text-xs text-gray-400 gap-2">
            <span className="uppercase tracking-wider font-semibold">当前阶段</span>
            <ArrowRight size={12} />
            <span className="text-gray-600 font-medium">
                {phases.find(p => p.id === currentPhase)?.sub}
            </span>
        </div>
      </div>
    </div>
  );
};

export default PhaseNavigation;