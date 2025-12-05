
import React, { useRef } from 'react';
import { DocumentSource, HistorySession } from '../types';
import { FileText, Upload, Plus, MessageSquare, Clock, FileImage, File, CheckSquare, Square, Trash2 } from 'lucide-react';

interface SidebarProps {
  documents: DocumentSource[];
  onFileUpload: (event: React.ChangeEvent<HTMLInputElement>) => void;
  selectedDocIds: string[];
  toggleDocumentSelection: (id: string) => void;
  historySessions: HistorySession[];
  onDeleteSession: (id: string) => void;
  onNewChat: () => void;
}

const Sidebar: React.FC<SidebarProps> = ({ 
  documents, 
  onFileUpload,
  selectedDocIds,
  toggleDocumentSelection,
  historySessions,
  onDeleteSession,
  onNewChat
}) => {
  const fileInputRef = useRef<HTMLInputElement>(null);

  const triggerUpload = () => {
    fileInputRef.current?.click();
  };

  const getIcon = (type: DocumentSource['type']) => {
    switch(type) {
      case 'pdf': return <File className="text-red-500" size={16} />;
      case 'image': return <FileImage className="text-purple-500" size={16} />;
      default: return <FileText className="text-blue-500" size={16} />;
    }
  };

  return (
    <div className="w-72 h-full bg-[#F8F9FA] border-r border-gray-200 flex flex-col flex-shrink-0">
      {/* Hidden Input */}
      <input 
        type="file" 
        ref={fileInputRef} 
        onChange={onFileUpload} 
        className="hidden" 
        accept=".pdf,.txt,.md,.json,.png,.jpg,.jpeg"
      />

      {/* Header */}
      <div className="p-5 border-b border-gray-100 flex-shrink-0">
        <h1 className="text-lg font-bold font-display text-gray-800 tracking-tight flex items-center gap-2">
          <div className="w-7 h-7 bg-blue-600 rounded-lg flex items-center justify-center text-white text-xs">KO</div>
          战略梳理
        </h1>
      </div>

      <div className="flex-1 overflow-hidden flex flex-col">
        {/* SECTION 1: SOURCES (Documents) - Takes up majority of space */}
        <div className="flex-1 overflow-y-auto p-4 min-h-0">
          <div className="flex items-center justify-between mb-3 px-1 sticky top-0 bg-[#F8F9FA] z-10 pb-2">
            <h3 className="text-xs font-semibold text-gray-500 uppercase tracking-wider">资料库 (Sources)</h3>
            <div className="flex gap-1">
              <span className="text-[10px] bg-gray-200 px-1.5 py-0.5 rounded text-gray-500">
                已选 {selectedDocIds.length}
              </span>
            </div>
          </div>
          
          <div className="space-y-2">
            {/* Compact Upload Button */}
            <div 
              onClick={triggerUpload}
              className="flex items-center gap-3 p-2.5 border border-dashed border-gray-300 rounded-xl bg-gray-50 hover:bg-white hover:border-blue-400 transition-all cursor-pointer group"
            >
              <div className="w-8 h-8 bg-blue-50 text-blue-500 rounded-lg flex items-center justify-center flex-shrink-0 group-hover:scale-105 transition-transform">
                <Plus size={18} />
              </div>
              <div className="flex flex-col text-left">
                <span className="text-xs font-semibold text-gray-700">添加文档 / 图片</span>
                <span className="text-[10px] text-gray-400">支持 PDF, IMG, TXT</span>
              </div>
            </div>

            {documents.map(doc => {
              const isSelected = selectedDocIds.includes(doc.id);
              return (
                <div 
                  key={doc.id}
                  onClick={() => toggleDocumentSelection(doc.id)}
                  className={`p-3 rounded-xl border cursor-pointer transition-all group relative ${
                    isSelected
                      ? 'bg-blue-50 border-blue-200 shadow-sm' 
                      : 'bg-white border-gray-200 hover:border-blue-300 hover:shadow-sm'
                  }`}
                >
                  <div className="flex items-center gap-2 mb-1">
                    {/* Checkbox for NotebookLM feel */}
                    <div className={`transition-colors ${isSelected ? 'text-blue-600' : 'text-gray-300 group-hover:text-gray-400'}`}>
                      {isSelected ? <CheckSquare size={16} /> : <Square size={16} />}
                    </div>

                    <div className={`p-1.5 rounded-lg ${isSelected ? 'bg-blue-100' : 'bg-gray-100 group-hover:bg-blue-50'}`}>
                      {getIcon(doc.type)}
                    </div>
                    <div className="flex-1 min-w-0">
                      <span className="text-sm font-medium text-gray-800 truncate block">{doc.title}</span>
                      <span className="text-[10px] text-gray-400 uppercase">{doc.type}</span>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* Divider */}
        <div className="mx-4 border-t border-gray-200 my-0"></div>

        {/* SECTION 2: CHAT HISTORY - Takes up smaller bottom portion (approx 30%) */}
        <div className="h-[30%] overflow-y-auto p-4 bg-gray-50/30">
          <div className="flex items-center justify-between mb-3 px-1 sticky top-0 bg-transparent z-10">
            <h3 className="text-xs font-semibold text-gray-500 uppercase tracking-wider">历史对话 (History)</h3>
            <button 
              onClick={onNewChat}
              className="text-xs flex items-center gap-1 text-blue-600 hover:text-blue-700 bg-blue-50 hover:bg-blue-100 px-2 py-1 rounded-md transition-colors"
            >
              <Plus size={12} /> 新建
            </button>
          </div>

          <div className="space-y-1">
            {historySessions.map(session => (
              <div 
                key={session.id}
                className={`group relative w-full text-left p-2 rounded-lg text-sm flex items-center gap-2 transition-all cursor-pointer ${
                  session.isActive 
                    ? 'bg-gray-200/50 text-gray-900 font-medium' 
                    : 'text-gray-500 hover:bg-gray-100'
                }`}
              >
                {session.isActive ? (
                   <MessageSquare size={14} className="text-gray-600 flex-shrink-0" />
                ) : (
                   <Clock size={14} className="flex-shrink-0" />
                )}
                
                <span className="truncate flex-1">{session.title}</span>
                
                {/* Delete Button - Shows on hover */}
                <button 
                  onClick={(e) => {
                    e.stopPropagation();
                    onDeleteSession(session.id);
                  }}
                  className="opacity-0 group-hover:opacity-100 p-1.5 hover:bg-red-100 hover:text-red-500 rounded transition-all"
                  title="删除会话"
                >
                  <Trash2 size={12} />
                </button>
              </div>
            ))}
            
            {historySessions.length === 0 && (
                <div className="text-center py-4 text-xs text-gray-400 italic">
                    暂无历史记录
                </div>
            )}
          </div>
        </div>
      </div>
      
      {/* User Info / Footer */}
      <div className="p-4 border-t border-gray-200 bg-gray-50/50 flex-shrink-0">
        <div className="flex items-center gap-2 text-xs text-gray-500">
            <div className="w-2 h-2 rounded-full bg-emerald-500"></div>
            智能体就绪 (v1.2 CN)
        </div>
      </div>
    </div>
  );
};

export default Sidebar;
