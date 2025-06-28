export interface Message {
  id: string;
  content: string;
  role: 'user' | 'assistant';
  timestamp: Date;
  cached?:boolean;
}

export interface ChatState {
  messages: Message[];
  isOpen: boolean;
  isTyping: boolean;
}