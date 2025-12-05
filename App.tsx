
import React, { useState, useEffect } from 'react';
import Sidebar from './components/Sidebar';
import ChatArea from './components/ChatArea';
import PhaseNavigation from './components/PhaseNavigation';
import StudioPanel from './components/StudioPanel';
import { generateResponse, generateSuggestedQuestions } from './services/geminiService';
import { Phase, DocumentSource, Message, StrategicReport, INITIAL_REPORT, HistorySession, StudioOutput } from './types';

const App: React.FC = () => {
  // App State
  const [phase, setPhase] = useState<Phase>(Phase.INTERNAL);
  const [documents, setDocuments] = useState<DocumentSource[]>([]);
  const [selectedDocIds, setSelectedDocIds] = useState<string[]>([]);
  
  const [report, setReport] = useState<StrategicReport>(INITIAL_REPORT);
  const [suggestedQuestions, setSuggestedQuestions] = useState<string[]>([]);
  const [isGeneratingQuestions, setIsGeneratingQuestions] = useState(false);
  const [studioOutputs, setStudioOutputs] = useState<StudioOutput[]>([]);
  
  // Updated Initial Message for "Interview Mode"
  const initialMessage: Message = {
    id: 'init_welcome',
    role: 'model',
    timestamp: Date.now(),
    content: `欢迎进入战略规划中心。

我是您的高级战略顾问。为了制定出精准的年度战略，我们需要先进行深度的【内部分析】。
**即使您没有准备文档也没有关系，我可以通过“访谈”的方式来引导您。**

我们先从最基础也是最关键的问题开始：

请用一句话清晰地告诉我：**你们的核心主营业务到底是什么？**

*(您可以上传资料辅助我分析，也可以直接在对话框中回答)*`
  };

  const [messages, setMessages] = useState<Message[]>([initialMessage]);
  const [isAiLoading, setIsAiLoading] = useState(false);

  const [historySessions, setHistorySessions] = useState<HistorySession[]>([
    { id: '1', title: '当前战略规划 (进行中)', timestamp: Date.now(), isActive: true },
    { id: '2', title: 'Q4 2023 复盘', timestamp: Date.now() - 86400000 * 2 },
  ]);

  // Effect to generate suggested questions
  useEffect(() => {
    const activeDocs = documents.filter(doc => selectedDocIds.includes(doc.id));
    if (activeDocs.length > 0) {
      setIsGeneratingQuestions(true);
      generateSuggestedQuestions(activeDocs)
        .then(questions => setSuggestedQuestions(questions))
        .catch(err => console.error(err))
        .finally(() => setIsGeneratingQuestions(false));
    } else {
      setSuggestedQuestions([]);
    }
  }, [selectedDocIds, documents]);

  const handleFileUpload = async (event: React.ChangeEvent<HTMLInputElement>) => {
    const files = event.target.files;
    if (!files || files.length === 0) return;

    const file = files[0];
    
    // Determine type
    let type: 'pdf' | 'image' | 'text' = 'text';
    const mime = file.type;
    if (mime.includes('pdf')) type = 'pdf';
    else if (mime.includes('image')) type = 'image';

    const newId = Date.now().toString();

    // Use different readers based on type
    if (type === 'text') {
      const reader = new FileReader();
      reader.onload = (e) => {
        const textContent = e.target?.result as string;
        const newDoc: DocumentSource = {
          id: newId,
          title: file.name,
          type: 'text',
          mimeType: mime || 'text/plain',
          content: textContent // readAsText handles UTF-8 correctly
        };
        setDocuments(prev => [...prev, newDoc]);
        setSelectedDocIds(prev => [...prev, newId]);
      };
      reader.readAsText(file);
    } else {
      const reader = new FileReader();
      reader.onload = (e) => {
        const base64String = e.target?.result as string;
        const base64Data = base64String.split(',')[1];
        const newDoc: DocumentSource = {
          id: newId,
          title: file.name,
          type: type,
          mimeType: mime,
          base64Data: base64Data
        };
        setDocuments(prev => [...prev, newDoc]);
        setSelectedDocIds(prev => [...prev, newId]);
      };
      reader.readAsDataURL(file);
    }
  };

  const toggleDocumentSelection = (id: string) => {
    setSelectedDocIds(prev => 
      prev.includes(id) ? prev.filter(docId => docId !== id) : [...prev, id]
    );
  };

  const handleDeleteSession = (id: string) => {
    setHistorySessions(prev => prev.filter(session => session.id !== id));
  };

  const handleNewChat = () => {
    setMessages([{ ...initialMessage, id: 'init_welcome_' + Date.now(), timestamp: Date.now() }]);
    setReport(INITIAL_REPORT);
    setPhase(Phase.INTERNAL);
    setStudioOutputs([]);
  };

  const handleSendMessage = async (text: string) => {
    const newUserMsg: Message = {
      id: Date.now().toString(),
      role: 'user',
      content: text,
      timestamp: Date.now()
    };

    setMessages(prev => [...prev, newUserMsg]);
    setIsAiLoading(true);

    const activeDocuments = documents.filter(doc => selectedDocIds.includes(doc.id));
    const recentHistory = messages.slice(-10);

    const response = await generateResponse(
      [...recentHistory, newUserMsg],
      activeDocuments,
      phase,
      report,
      text
    );

    setIsAiLoading(false);

    if (response.text) {
      const newAiMsg: Message = {
        id: Date.now().toString() + '_ai',
        role: 'model',
        content: response.text,
        timestamp: Date.now(),
        extractedData: response.extractedData
      };
      setMessages(prev => [...prev, newAiMsg]);
    }
  };

  // UPDATED: Direct output generation, NO Chat interaction
  const handleStudioAction = (actionType: string) => {
    const id = Date.now().toString();
    const now = new Date();
    const timeString = `${now.getHours()}:${now.getMinutes().toString().padStart(2, '0')}`;

    // 1. Create Loading Item
    const loadingItem: StudioOutput = {
      id,
      type: actionType as any,
      title: '正在生成...',
      date: timeString,
      status: 'loading'
    };

    setStudioOutputs(prev => [loadingItem, ...prev]);

    // 2. Simulate Generation Delay
    setTimeout(() => {
      // 3. Mock Data based on AI Bubble Theme
      let finalTitle = 'Untitled';
      let fileSize = '0 KB';

      switch (actionType) {
        case 'report_pdf':
          finalTitle = '2024 AI Industry Analysis - Bubble or Boom.pdf';
          fileSize = '2.4 MB';
          break;
        case 'ppt':
          finalTitle = 'Strategic Outlook: Navigating the AI Hype Cycle.pptx';
          fileSize = '5.1 MB';
          break;
        case 'image':
          finalTitle = 'Market_Trend_Curve_v2.png';
          fileSize = '1.2 MB';
          break;
        case 'case':
          finalTitle = 'Case Study: Dotcom Bubble Comparison';
          fileSize = '850 KB';
          break;
        case 'assignment':
          finalTitle = 'Executive Reflection: Risk Assessment Worksheet.docx';
          fileSize = '120 KB';
          break;
      }

      setStudioOutputs(prev => prev.map(item => 
        item.id === id 
          ? { ...item, status: 'completed', title: finalTitle, fileSize } 
          : item
      ));
    }, 2000); // 2 second fake generation time
  };

  return (
    <div className="flex h-screen w-full bg-[#f0f2f5] overflow-hidden text-gray-900 font-sans">
      <Sidebar 
        documents={documents} 
        onFileUpload={handleFileUpload}
        selectedDocIds={selectedDocIds}
        toggleDocumentSelection={toggleDocumentSelection}
        historySessions={historySessions}
        onDeleteSession={handleDeleteSession}
        onNewChat={handleNewChat}
      />
      
      <main className="flex-1 flex flex-col min-w-0 bg-white m-2 ml-0 rounded-2xl shadow-sm border border-gray-200 overflow-hidden relative">
        <PhaseNavigation 
          currentPhase={phase} 
          setPhase={setPhase} 
        />
        <ChatArea 
          messages={messages} 
          onSendMessage={handleSendMessage}
          isLoading={isAiLoading}
          currentPhase={phase}
          suggestedQuestions={suggestedQuestions}
        />
      </main>
      
      {/* Right Studio Panel */}
      <div className="m-2 ml-0">
        <StudioPanel onAction={handleStudioAction} outputs={studioOutputs} />
      </div>
    </div>
  );
};

export default App;
