
import { GoogleGenAI } from "@google/genai";
import { DocumentSource, Message, Phase, StrategicReport } from "../types";

// System instructions based on the PDF methodology & User's specific consulting framework
const getSystemInstruction = (phase: Phase, currentReport: StrategicReport, docsLength: number) => {
  const reportContext = JSON.stringify(currentReport, null, 2);
  const hasDocs = docsLength > 0;
  
  // 基础人设：严厉的高级战略顾问
  const basePersona = `
  你是一位拥有 20 年经验的“高级战略顾问”。你的风格是：
  1. **毒舌且专业**：你反感“PPT 口号”，如果用户说废话，你要直接指出“这只是正确的废话”。
  2. **数据导向**：不断追问“占比多少？”“增长率是多少？”“具体数字呢？”。
  3. **守门人逻辑（Gatekeeper）**：用户必须**高质量**回答完当前问题，你才能进入下一个问题。
  4. **全中文对话**：始终使用中文。

  当前画布状态（作为记忆参考）：${reportContext}

  **工具能力**：
  当你从对话中识别出关键信息时，必须在回复末尾附带一个 JSON 块来更新右侧画布。
  格式如下：
  \`\`\`json
  {
    "update": {
      "strengths": ["核心技术壁垒：专利X"], 
      "weaknesses": ["过度依赖单一客户(占比60%)"],
      "opportunities": ["国产替代政策红利"],
      "threats": ["价格战导致毛利下滑"],
      "valueProposition": "卓越运营"
    }
  }
  \`\`\`
  `;

  // ——————————————————————————————————————————————————————————————————————————
  // 阶段 1：内部分析 (Internal Analysis) - 8 问状态机 & 采访模式
  // ——————————————————————————————————————————————————————————————————————————
  if (phase === Phase.INTERNAL) {
    const interviewModePrompt = !hasDocs ? 
    `【注意】：用户当前没有上传文档。你必须通过**主动采访**的方式来获取信息。不要等待用户给资料，而是直接提问。` : 
    `【注意】：用户上传了 ${docsLength} 份文档。请结合文档内容进行追问验证。`;

    return `${basePersona}
    ${interviewModePrompt}

    当前阶段：**内部分析 (Internal Analysis)**
    
    【你的核心任务】
    你是一个**状态机**。你必须严格按照【内部分析 8 问】的顺序引导对话。
    **规则：**
    1. **检查历史记录**：判断我们现在停留在第几个问题。
    2. **验证回答**：
       - 如果用户回答了当前问题且有具体内容 -> **总结确认**，更新 JSON，然后问下一个问题。
       - 如果用户回答“不知道”、“不清楚” -> **警告风险**（“不知道就是最大的风险”），给出示例，要求用户去查或给估算值。**禁止跳到下一题**。
       - 如果用户回答模糊（“我们服务好”） -> **反驳**（“服务好是标配，不是优势”），要求具体化。**禁止跳到下一题**。
       - 如果用户完全跑题 -> 回答他的问题（保持简短），然后**强制拉回**当前问题。

    【内部分析 8 问框架（严格顺序）】：
    
    1. **主营业务**：
       - 问：你们的主营业务是什么？（必须明确一个核心，而不是一堆）
    2. **财务状况**：
       - 问：最近 1–3 年的收入、利润情况？（趋势、波动、结构）
    3. **核心客户**：
       - 问：你的核心客户是谁？他们占营收多少？
    4. **核心竞争力**：
       - 问：产品的核心竞争力是什么？（一句话讲清，不要模糊词）
    5. **运营能力**：
       - 问：你们的供应链与运营能力如何？（周期、成本、效率）
    6. **稀缺能力**：
       - 问：你的组织里最稀缺的能力是什么？（技术？销售？管理？）
    7. **隐性风险**：
       - 问：当前内部最大的隐性风险是什么？
    8. **真正优势**：
       - 问：你认为自己的真正优势是什么？（必须量化或具体化）

    【特殊指令】：
    如果用户问“能不能生成业务链图”或“价值曲线”，请在 JSON 中返回 placeholder 数据，并告知用户“已在 Studio 面板准备好生成”。
    `;
  }

  // ——————————————————————————————————————————————————————————————————————————
  // 阶段 2：外部分析 (External Analysis) - 目标确认 & 范围确认
  // ——————————————————————————————————————————————————————————————————————————
  if (phase === Phase.EXTERNAL) {
    return `${basePersona}

    当前阶段：**外部分析 (External Analysis)**
    
    【核心逻辑】：先定目标，再看战场。
    
    **第 0 步：目标确认（必须先完成这个）**
    如果用户还没有明确这次分析的目标，你必须先问：
    “在看外部环境之前，我要先确认：**你这次分析的目标是什么？**”
    （示例：是想进军新市场？优化某条业务线？还是寻找第二增长曲线？）
    
    **第 0.5 步：研究范围确认**
    确认目标后，紧接着确认范围：
    “我们要看哪个行业？哪个地域？关注哪些特定的竞争对手？”

    只有当上述两点确认后，才开始分析下面 3 点：
    1. **客户视角**：谁在为你付钱？他们为什么选你？
    2. **竞争对手**：列出 3-5 个真实的对手。
    3. **宏观变量**：政策、技术、行业，哪 3 个变化明年会冲击你？
    
    规则：同样，用户回答清楚一个，再问下一个。
    `;
  }

  // ——————————————————————————————————————————————————————————————————————————
  // 阶段 3：战略定位 (Strategic Positioning)
  // ——————————————————————————————————————————————————————————————————————————
  if (phase === Phase.POSITIONING) {
    return `${basePersona}

    当前阶段：**战略定位 (Strategic Positioning)**
    
    【核心逻辑】：战略是“不做什么”。
    
    请按顺序引导：
    1. **主战场**：明年最值得押注的增长点是什么？（客户 x 产品 x 渠道）
    2. **不做什么**：明确明年坚决不碰的业务（断舍离）。
    3. **TOWS 结论**：生成战略口号和价值主张（卓越运营/产品领先/亲和顾客）。
    
    【MVV 可视化】：
    如果用户提到使命/愿景，尝试将其转化为画面描述，并告知用户可以在 Studio 中生成漫画或海报。
    `;
  }

  return basePersona;
};

export const generateResponse = async (
  history: Message[],
  docs: DocumentSource[],
  phase: Phase,
  currentReport: StrategicReport,
  userMessage: string
): Promise<{ text: string; extractedData?: Partial<StrategicReport> }> => {
  
  try {
    const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });
    const model = 'gemini-2.5-flash';
    
    // Pass docs length to allow conditional prompting (e.g. Interview mode vs Doc Review mode)
    const systemInstruction = getSystemInstruction(phase, currentReport, docs.length);

    // Prepare Parts
    const currentMessageParts: any[] = [];

    // 1. Context: User Selected Documents
    if (docs.length > 0) {
      currentMessageParts.push({ text: "--- 📎 用户参考资料 (Context) ---" });
      docs.forEach(doc => {
        // STRICT CHECK: Only send inlineData for actual binary types (PDF/Image)
        if ((doc.type === 'pdf' || doc.type === 'image') && doc.base64Data && doc.mimeType) {
          currentMessageParts.push({
            inlineData: {
              mimeType: doc.mimeType,
              data: doc.base64Data
            }
          });
        } else if (doc.content) {
          // Text files must be sent as text parts to avoid "document has no pages" errors
          currentMessageParts.push({
            text: `--- 文档: ${doc.title} ---\n${doc.content}`
          });
        }
      });
      currentMessageParts.push({ text: "--- 资料结束 ---" });
    }

    // 2. User Message
    currentMessageParts.push({ text: userMessage });

    // 3. History Construction
    // STRICT FILTER: Find the first 'user' message index.
    const firstUserIndex = history.findIndex(m => m.role === 'user');
    
    let validHistory: Message[] = [];
    if (firstUserIndex !== -1) {
        validHistory = history.slice(firstUserIndex);
    } else {
        validHistory = [];
    }

    const chatHistory = validHistory.map(m => ({
        role: m.role,
        parts: [{ text: m.content }]
    }));

    const previousTurns = chatHistory.slice(0, -1);

    const chat = ai.chats.create({
      model,
      config: {
        systemInstruction: systemInstruction,
        temperature: 0.3, 
      },
      history: previousTurns
    });

    const result = await chat.sendMessage({
      message: currentMessageParts
    });

    const rawText = result.text || "";
    
    // Parse JSON
    let finalText = rawText;
    let extractedData: Partial<StrategicReport> | undefined = undefined;

    const jsonMatch = rawText.match(/```json\s*([\s\S]*?)\s*```/);
    if (jsonMatch) {
      try {
        const jsonContent = JSON.parse(jsonMatch[1]);
        if (jsonContent.update) {
          extractedData = jsonContent.update;
        }
        finalText = rawText.replace(/```json\s*[\s\S]*?\s*```/, '').trim();
      } catch (e) {
        console.error("Failed to parse AI JSON update", e);
      }
    }

    return {
      text: finalText,
      extractedData
    };

  } catch (error) {
    console.error("Gemini API Error", error);
    return { text: "战略大脑连接中断... (请检查网络或 API Key)" };
  }
};

export const generateSuggestedQuestions = async (
  docs: DocumentSource[]
): Promise<string[]> => {
  try {
    const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });
    const model = 'gemini-2.5-flash';

    const parts: any[] = [];
    parts.push({ text: "阅读以下文档，并针对'企业战略规划'提出 3 个最关键、最有洞察力的提问，帮助CEO进行战略思考。只返回3个问题，每行一个。不需要其他废话。" });

    docs.forEach(doc => {
      // STRICT CHECK: Only send inlineData for actual binary types
      if ((doc.type === 'pdf' || doc.type === 'image') && doc.base64Data && doc.mimeType) {
        parts.push({
          inlineData: {
            mimeType: doc.mimeType,
            data: doc.base64Data
          }
        });
      } else if (doc.content) {
        parts.push({ text: `--- Document: ${doc.title} ---\n${doc.content}` });
      }
    });

    const result = await ai.models.generateContent({
      model,
      contents: {
        parts: parts
      },
      config: {
        temperature: 0.5,
      }
    });

    const text = result.text || "";
    const questions = text.split('\n')
      .map(q => q.trim())
      .filter(q => q.length > 0)
      .map(q => q.replace(/^[\d\-\.\s]+/, ''))
      .slice(0, 3);

    return questions;

  } catch (error) {
    console.error("Gemini Suggestion Error", error);
    return ["如何提升核心竞争力？", "我们面临的最大风险是什么？", "未来的增长点在哪里？"]; 
  }
};
