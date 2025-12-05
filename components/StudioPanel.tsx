
import React from 'react';
import { 
  FileText, 
  Presentation,
  Image as ImageIcon,
  BookOpen,
  PenTool,
  Download,
  Box,
  Loader2,
  FileCheck
} from 'lucide-react';
import { StudioOutput } from '../types';

interface StudioPanelProps {
  onAction: (action: string) => void;
  outputs: StudioOutput[];
}

const StudioPanel: React.FC<StudioPanelProps> = ({ onAction, outputs }) => {
  // Tools configuration
  const tools = [
    { id: 'report_pdf', label: '报告 PDF', icon: FileText, color: 'bg-red-50 text-red-600' },
    { id: 'ppt', label: 'PPT', icon: Presentation, color: 'bg-orange-50 text-orange-600' },
    { id: 'image', label: '图片', icon: ImageIcon, color: 'bg-blue-50 text-blue-600' },
    { id: 'case', label: '标杆案例卡', icon: BookOpen, color: 'bg-emerald-50 text-emerald-600' },
    { id: 'assignment', label: '生成作业', icon: PenTool, color: 'bg-purple-50 text-purple-600' },
  ];

  // Helper to get icon for output item
  const getOutputIcon = (type: string) => {
    switch (type) {
        case 'report_pdf': return <FileText size={18} className="text-red-500" />;
        case 'ppt': return <Presentation size={18} className="text-orange-500" />;
        case 'image': return <ImageIcon size={18} className="text-blue-500" />;
        case 'case': return <BookOpen size={18} className="text-emerald-500" />;
        case 'assignment': return <PenTool size={18} className="text-purple-500" />;
        default: return <FileText size={18} className="text-gray-500" />;
    }
  };

  return (
    <div className="w-80 h-full bg-white border-l border-gray-200 flex flex-col flex-shrink-0">
      <div className="p-4 border-b border-gray-100 flex items-center justify-between flex-shrink-0">
        <h2 className="font-display font-bold text-gray-800">Studio</h2>
        <div className="w-4 h-4 border border-gray-400 rounded-sm cursor-pointer hover:bg-gray-100"></div>
      </div>

      {/* Top Section: Outputs List (Occupies remaining space, approx 2/3) */}
      <div className="flex-1 overflow-y-auto p-4 custom-scrollbar bg-white relative">
        <p className="text-xs text-gray-400 mb-4 font-medium uppercase tracking-wider sticky top-0 bg-white z-10 pb-2 flex items-center justify-between">
            <span>输出 (OUTPUTS)</span>
            <span className="text-[10px] bg-gray-100 px-1.5 py-0.5 rounded text-gray-500">{outputs.length}</span>
        </p>
        
        {outputs.length === 0 ? (
          /* Placeholder for Empty State */
          <div className="flex flex-col items-center justify-center h-48 text-gray-300 gap-3 border-2 border-dashed border-gray-100 rounded-xl mt-4">
             <div className="w-12 h-12 bg-gray-50 rounded-full flex items-center justify-center">
               <Box size={20} className="text-gray-300" />
             </div>
             <p className="text-xs">Studio 输出将保存在此处</p>
          </div>
        ) : (
          /* Output Items List */
          <div className="space-y-3">
            {outputs.map((item) => (
                <div key={item.id} className="p-3 rounded-xl border border-gray-100 bg-gray-50/50 hover:bg-white hover:border-blue-200 hover:shadow-md transition-all group">
                    <div className="flex items-start gap-3">
                        <div className="mt-1 flex-shrink-0 w-8 h-8 bg-white rounded-lg flex items-center justify-center border border-gray-100 shadow-sm">
                            {item.status === 'loading' ? (
                                <Loader2 size={16} className="text-blue-500 animate-spin" />
                            ) : (
                                getOutputIcon(item.type)
                            )}
                        </div>
                        <div className="flex-1 min-w-0">
                            <h4 className="text-sm font-medium text-gray-800 leading-tight mb-1 truncate" title={item.title}>
                                {item.title}
                            </h4>
                            <div className="flex items-center gap-2 text-[10px] text-gray-400">
                                <span>{item.date}</span>
                                {item.fileSize && (
                                    <>
                                        <span>•</span>
                                        <span>{item.fileSize}</span>
                                    </>
                                )}
                            </div>
                        </div>
                    </div>
                    {item.status === 'completed' && (
                        <div className="mt-3 flex items-center justify-end gap-2 opacity-60 group-hover:opacity-100 transition-opacity">
                            <button className="text-xs flex items-center gap-1 text-gray-600 hover:text-blue-600 bg-white border border-gray-200 hover:border-blue-300 px-2 py-1 rounded-md transition-all">
                                <Download size={12} /> 下载
                            </button>
                        </div>
                    )}
                </div>
            ))}
          </div>
        )}
      </div>

      {/* Bottom Section: Creation Tools (Occupies ~1/3 height) */}
      <div className="h-[40%] min-h-[280px] border-t border-gray-200 bg-gray-50 flex flex-col shadow-[0_-4px_20px_rgba(0,0,0,0.02)] z-10">
        <div className="p-4 flex-1 overflow-y-auto custom-scrollbar">
          <p className="text-xs text-gray-500 mb-4 font-medium uppercase tracking-wider flex items-center gap-2">
            创作工具 (CREATE)
            <span className="flex-1 h-px bg-gray-200"></span>
          </p>
          
          <div className="grid grid-cols-2 gap-3 pb-2">
            {tools.map((tool) => {
              const Icon = tool.icon;
              return (
                <button
                  key={tool.id}
                  onClick={() => onAction(tool.id)}
                  className="p-3 rounded-xl border border-gray-200 shadow-sm hover:shadow-md hover:border-blue-300 hover:-translate-y-0.5 transition-all flex flex-col gap-2 items-start text-left group bg-white"
                >
                  <div className={`p-1.5 rounded-lg ${tool.color.replace('text-', 'bg-opacity-20 bg-')}`}>
                     <Icon size={18} className={`${tool.color.split(' ')[1]}`} />
                  </div>
                  <span className="text-xs font-semibold text-gray-700 group-hover:text-gray-900">{tool.label}</span>
                </button>
              );
            })}
          </div>
        </div>
      </div>
    </div>
  );
};

export default StudioPanel;
