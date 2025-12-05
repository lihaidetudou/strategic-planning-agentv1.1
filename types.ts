
export enum Phase {
  INTERNAL = 'internal',
  EXTERNAL = 'external',
  POSITIONING = 'positioning'
}

export interface DocumentSource {
  id: string;
  title: string;
  content?: string; // For pure text created manually
  base64Data?: string; // For uploaded files
  mimeType?: string;   // e.g., 'application/pdf', 'image/png'
  type: 'pdf' | 'text' | 'image';
}

export interface Message {
  id: string;
  role: 'user' | 'model';
  content: string;
  timestamp: number;
  extractedData?: Partial<StrategicReport>; // Data extracted by AI to update the canvas
}

export interface HistorySession {
  id: string;
  title: string;
  timestamp: number;
  isActive?: boolean; // To mark the current open session
}

export interface StrategicReport {
  // Internal Analysis
  strengths: string[];
  weaknesses: string[];
  benchmarks: Array<{ name: string; reason: string; keyLearn: string }>;
  
  // External Analysis
  opportunities: string[];
  threats: string[];
  competitors: Array<{ name: string; strategy: string }>;
  
  // Strategic Positioning
  valueProposition: string | null; 
  towsMatrix: {
    so: string[]; // Strengths-Opportunities
    wo: string[]; // Weaknesses-Opportunities
    st: string[]; // Strengths-Threats
    wt: string[]; // Weaknesses-Threats
  };
  finalSlogan: string;
}

export const INITIAL_REPORT: StrategicReport = {
  strengths: [],
  weaknesses: [],
  benchmarks: [],
  opportunities: [],
  threats: [],
  competitors: [],
  valueProposition: null,
  towsMatrix: { so: [], wo: [], st: [], wt: [] },
  finalSlogan: ""
};

export interface StudioOutput {
  id: string;
  type: 'report_pdf' | 'ppt' | 'image' | 'case' | 'assignment';
  title: string;
  date: string;
  status: 'loading' | 'completed';
  fileSize?: string;
  downloadUrl?: string; // Placeholder for real URL
}
