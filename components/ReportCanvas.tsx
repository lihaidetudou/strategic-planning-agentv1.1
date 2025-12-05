import React from 'react';
import { StrategicReport, Phase } from '../types';
import { BarChart2, Lightbulb, AlertTriangle, TrendingUp, TrendingDown, Target, Award } from 'lucide-react';

interface ReportCanvasProps {
  report: StrategicReport;
  currentPhase: Phase;
}

interface ListItemProps {
  text: string;
  type: 'positive' | 'negative' | 'neutral';
}

const ListItem: React.FC<ListItemProps> = ({ text, type }) => (
  <div className="flex items-start gap-2 mb-2 group">
    <div className={`mt-1.5 w-1.5 h-1.5 rounded-full flex-shrink-0 ${
      type === 'positive' ? 'bg-emerald-500' : type === 'negative' ? 'bg-rose-500' : 'bg-blue-400'
    }`} />
    <span className="text-sm text-gray-700 leading-relaxed">{text}</span>
  </div>
);

const ReportCanvas: React.FC<ReportCanvasProps> = ({ report, currentPhase }) => {

  return (
    <div className="w-96 h-full bg-white border-l border-gray-200 flex flex-col flex-shrink-0 shadow-xl shadow-gray-200/50 z-20">
      <div className="p-5 border-b border-gray-100 bg-white/80 backdrop-blur-sm sticky top-0 z-10">
        <h2 className="text-lg font-bold font-display text-gray-800 flex items-center gap-2">
          <BarChart2 size={20} className="text-blue-600" />
          战略画布
        </h2>
        <p className="text-xs text-gray-500 mt-1">实时结构化报告</p>
      </div>

      <div className="flex-1 overflow-y-auto p-5 space-y-6">
        
        {/* Internal Analysis Section */}
        <section className={`transition-opacity duration-500 ${currentPhase === Phase.INTERNAL ? 'opacity-100' : 'opacity-70'}`}>
          <div className="flex items-center gap-2 mb-3 text-gray-400 uppercase text-xs font-bold tracking-widest">
            内部分析
            <div className="flex-1 h-px bg-gray-100"></div>
          </div>
          
          <div className="bg-emerald-50 rounded-xl p-4 mb-3 border border-emerald-100">
            <h3 className="text-sm font-semibold text-emerald-800 mb-2 flex items-center gap-2">
              <TrendingUp size={16} /> 优势 (Strengths)
            </h3>
            {report.strengths.length > 0 ? (
              report.strengths.map((s, i) => <ListItem key={i} text={s} type="positive" />)
            ) : (
              <span className="text-xs text-emerald-600/50 italic">讨论内部优势以生成...</span>
            )}
          </div>

          <div className="bg-rose-50 rounded-xl p-4 border border-rose-100">
            <h3 className="text-sm font-semibold text-rose-800 mb-2 flex items-center gap-2">
              <TrendingDown size={16} /> 劣势 (Weaknesses)
            </h3>
             {report.weaknesses.length > 0 ? (
              report.weaknesses.map((w, i) => <ListItem key={i} text={w} type="negative" />)
            ) : (
              <span className="text-xs text-rose-600/50 italic">讨论内部劣势以生成...</span>
            )}
          </div>
        </section>

        {/* External Analysis Section */}
        <section className={`transition-opacity duration-500 ${currentPhase === Phase.EXTERNAL ? 'opacity-100' : 'opacity-70'}`}>
          <div className="flex items-center gap-2 mb-3 text-gray-400 uppercase text-xs font-bold tracking-widest pt-2">
            外部分析
            <div className="flex-1 h-px bg-gray-100"></div>
          </div>

          <div className="bg-blue-50 rounded-xl p-4 mb-3 border border-blue-100">
            <h3 className="text-sm font-semibold text-blue-800 mb-2 flex items-center gap-2">
              <Lightbulb size={16} /> 机会 (Opportunities)
            </h3>
             {report.opportunities.length > 0 ? (
              report.opportunities.map((o, i) => <ListItem key={i} text={o} type="neutral" />)
            ) : (
              <span className="text-xs text-blue-600/50 italic">探索市场机会...</span>
            )}
          </div>

          <div className="bg-amber-50 rounded-xl p-4 border border-amber-100">
            <h3 className="text-sm font-semibold text-amber-800 mb-2 flex items-center gap-2">
              <AlertTriangle size={16} /> 威胁 (Threats)
            </h3>
             {report.threats.length > 0 ? (
              report.threats.map((t, i) => <ListItem key={i} text={t} type="negative" />)
            ) : (
              <span className="text-xs text-amber-600/50 italic">识别潜在威胁...</span>
            )}
          </div>
        </section>

        {/* Strategic Positioning Section */}
        <section className={`transition-opacity duration-500 ${currentPhase === Phase.POSITIONING ? 'opacity-100' : 'opacity-70'}`}>
          <div className="flex items-center gap-2 mb-3 text-gray-400 uppercase text-xs font-bold tracking-widest pt-2">
            战略定位
            <div className="flex-1 h-px bg-gray-100"></div>
          </div>

          <div className="bg-violet-50 rounded-xl p-4 border border-violet-100">
            <h3 className="text-sm font-semibold text-violet-800 mb-2 flex items-center gap-2">
              <Award size={16} /> 价值主张
            </h3>
            {report.valueProposition ? (
              <div className="text-violet-900 font-medium text-lg text-center py-2 bg-white/50 rounded-lg">
                {report.valueProposition}
              </div>
            ) : (
              <span className="text-xs text-violet-600/50 italic">待定 (卓越运营 / 产品领先 / 亲和顾客)</span>
            )}
          </div>

           <div className="mt-4 p-4 border border-gray-200 rounded-xl bg-gray-50">
             <h3 className="text-sm font-semibold text-gray-700 mb-2 flex items-center gap-2">
               <Target size={16} /> 战略口号
             </h3>
             {report.finalSlogan ? (
                <p className="text-gray-800 italic font-serif text-center">"{report.finalSlogan}"</p>
             ) : (
               <p className="text-xs text-gray-400 italic">尚未生成。</p>
             )}
           </div>
        </section>

      </div>
    </div>
  );
};

export default ReportCanvas;