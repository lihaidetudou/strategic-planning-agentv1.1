
import React, { useRef, useEffect } from 'react';
import { Message, Phase } from '../types';
import { Send, Bot, User, Sparkles } from 'lucide-react';

interface ChatAreaProps {
  messages: Message[];
  onSendMessage: (text: string) => void;
  isLoading: boolean;
  currentPhase: Phase;
  suggestedQuestions?: string[];
}

const ChatArea: React.FC<ChatAreaProps> = ({ messages, onSendMessage, isLoading, currentPhase, suggestedQuestions = [] }) => {
  const [input, setInput] = React.useState('');
  const messagesEndRef = useRef<HTMLDivElement>(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (input.trim() && !isLoading) {
      onSendMessage(input);
      setInput('');
    }
  };

  // Phase-specific suggestions in Chinese (Fallback if no document suggestions)
  const getPhaseSuggestions = () => {
    switch (currentPhase) {
      case Phase.INTERNAL:
        return ["我们最大的财务优势是什么？", "分析我们的核心竞争力。", "我们运营上有哪些明显的短板？"];
      case Phase.EXTERNAL:
        return ["帮我分析一下行业里的主要竞争对手。", "目前的宏观政策对我们有什么影响（PESTEL）？", "市场上有哪些未被满足的机会？"];
      case Phase.POSITIONING:
        return ["基于之前的分析，推荐一个价值主张。", "帮我起一个响亮的战略口号。", "生成 TOWS 矩阵策略。"];
      default:
        return [];
    }
  };

  // Logic: If there are smart suggestions from documents, show them. Otherwise show phase defaults.
  // Also only show suggestions if chat is relatively empty (start of conversation) to avoid clutter, 
  // OR show smart suggestions always above input bar if they are newly generated.
  // For this design, let's show them at the bottom if available.
  const activeSuggestions = suggestedQuestions.length > 0 ? suggestedQuestions : getPhaseSuggestions();

  // Map phase to Chinese for display
  const phaseName = currentPhase === Phase.INTERNAL ? '内部分析' : currentPhase === Phase.EXTERNAL ? '外部分析' : '战略定位';

  return (
    <div className="flex-1 flex flex-col h-full relative overflow-hidden bg-white">
      {/* Messages */}
      <div className="flex-1 overflow-y-auto p-4 sm:p-8 space-y-6 scroll-smooth">
        {messages.length === 0 && (
          <div className="flex flex-col items-center justify-center h-full text-center opacity-60">
            <div className="w-16 h-16 bg-blue-50 text-blue-500 rounded-2xl flex items-center justify-center mb-4">
              <Sparkles size={32} />
            </div>
            <h2 className="text-xl font-display font-medium text-gray-800 mb-2">准备好开始战略规划了吗？</h2>
            <p className="text-sm text-gray-500 max-w-md">
              我已经准备好阅读您的文档。
              <br/>当前阶段：
              <span className="font-semibold text-blue-600 mx-1">{phaseName}</span>
              <br/>请勾选左侧文档并开始提问。
            </p>
          </div>
        )}

        {messages.map((msg) => (
          <div
            key={msg.id}
            className={`flex gap-4 max-w-3xl mx-auto ${
              msg.role === 'user' ? 'justify-end' : 'justify-start'
            }`}
          >
            {msg.role === 'model' && (
              <div className="w-8 h-8 rounded-full bg-blue-600 text-white flex items-center justify-center flex-shrink-0 mt-2 shadow-sm">
                <Bot size={16} />
              </div>
            )}
            
            <div
              className={`relative px-5 py-3.5 rounded-2xl text-[15px] leading-relaxed max-w-[85%] shadow-sm ${
                msg.role === 'user'
                  ? 'bg-gray-100 text-gray-800 rounded-br-none'
                  : 'bg-white border border-gray-100 text-gray-800 rounded-bl-none shadow-md'
              }`}
            >
              <div className="whitespace-pre-wrap markdown-body">
                {msg.content}
              </div>
              
              {msg.extractedData && (
                <div className="mt-3 pt-3 border-t border-black/5 text-xs text-blue-600 flex items-center gap-1 font-medium">
                  <Sparkles size={12} />
                  战略画布已更新
                </div>
              )}
            </div>
          </div>
        ))}
        {isLoading && (
          <div className="flex gap-4 max-w-3xl mx-auto">
             <div className="w-8 h-8 rounded-full bg-blue-600 text-white flex items-center justify-center flex-shrink-0 mt-2">
                <Bot size={16} />
              </div>
              <div className="bg-white border border-gray-100 px-5 py-4 rounded-2xl rounded-bl-none shadow-md">
                <div className="flex space-x-2">
                  <div className="w-2 h-2 bg-gray-400 rounded-full animate-bounce" style={{ animationDelay: '0ms' }} />
                  <div className="w-2 h-2 bg-gray-400 rounded-full animate-bounce" style={{ animationDelay: '150ms' }} />
                  <div className="w-2 h-2 bg-gray-400 rounded-full animate-bounce" style={{ animationDelay: '300ms' }} />
                </div>
              </div>
          </div>
        )}
        <div ref={messagesEndRef} />
      </div>

      {/* Input Area */}
      <div className="p-6 bg-white border-t border-gray-100">
        <div className="max-w-3xl mx-auto">
          {/* Quick Suggestions */}
          {activeSuggestions.length > 0 && (
             <div className="flex gap-2 overflow-x-auto pb-3 scrollbar-hide mb-1">
               {activeSuggestions.map((s, i) => (
                 <button
                   key={i}
                   onClick={() => onSendMessage(s)}
                   className="whitespace-nowrap px-4 py-1.5 rounded-full bg-gray-50 border border-gray-200 text-xs text-gray-600 hover:bg-blue-50 hover:border-blue-200 transition-colors flex items-center gap-1"
                 >
                   {suggestedQuestions.includes(s) && <Sparkles size={10} className="text-purple-500"/>}
                   {s}
                 </button>
               ))}
             </div>
          )}

          <form onSubmit={handleSubmit} className="relative">
            <input
              type="text"
              value={input}
              onChange={(e) => setInput(e.target.value)}
              placeholder={`针对 ${phaseName} 提问...`}
              className="w-full pl-5 pr-12 py-4 rounded-full bg-gray-50 border border-gray-200 focus:bg-white focus:border-blue-300 focus:ring-4 focus:ring-blue-50 transition-all outline-none text-gray-700 placeholder-gray-400 font-normal shadow-sm"
              disabled={isLoading}
            />
            <button
              type="submit"
              disabled={!input.trim() || isLoading}
              className="absolute right-2 top-2 p-2 bg-blue-600 text-white rounded-full hover:bg-blue-700 disabled:bg-gray-200 disabled:cursor-not-allowed transition-all shadow-md"
            >
              <Send size={18} />
            </button>
          </form>
          <div className="text-center mt-2">
            <span className="text-[10px] text-gray-300">AI 可能会犯错，请核实重要信息。</span>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ChatArea;
