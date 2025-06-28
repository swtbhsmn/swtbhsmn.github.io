import React, { useEffect, useRef } from 'react';
import { Message } from '../../types/chat';
import { MessageBubble } from './MessageBubble';
import { TypingIndicator } from './TypingIndicator';
import { DefaultQuestions } from './DefaultQuestions';

interface ChatMessagesProps {
  messages: Message[];
  isTyping: boolean;
  onSelectQuestion: (question: string) => void;
}

export const ChatMessages: React.FC<ChatMessagesProps> = ({ messages, isTyping, onSelectQuestion}) => {
  const messagesEndRef = useRef<HTMLDivElement>(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages, isTyping]);

  return (
    <div className="flex-1 overflow-y-auto bg-gradient-to-b from-gray-50 to-white">
      {messages.length === 0 ? (
        <div className="flex flex-col h-full">
          {/* Welcome Header */}
          <div className="flex flex-col items-center justify-center p-6 text-center">
            <div className="w-16 h-16 bg-gradient-to-br from-blue-500 to-purple-600 rounded-full flex items-center justify-center mb-4">
              <svg className="w-8 h-8 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 12h.01M12 12h.01M16 12h.01M21 12c0 4.418-4.03 8-9 8a9.863 9.863 0 01-4.255-.949L3 20l1.395-3.72C3.512 15.042 3 13.574 3 12c0-4.418 4.03-8 9-8s9 3.582 9 8z" />
              </svg>
            </div>
            <h3 className="text-lg font-semibold text-gray-800 mb-2">Welcome to AI Chat</h3>
            <p className="text-gray-600 text-sm max-w-xs mb-4">
              {/* I'm here to help you with any questions or tasks. Choose from the suggestions below or ask me anything! */}
              Have questions about me I’m all ears — type away!
            </p>
          </div>
          
          {/* Default Questions */}
          <div className="flex-1">
            <DefaultQuestions onSelectQuestion={onSelectQuestion} />
          </div>
        </div>
      ) : (
        <div className="p-4">
          {messages.map((message) => (
            <MessageBubble key={message.id} message={message}/>
          ))}
          {isTyping && <TypingIndicator />}
        </div>
      )}
      <div ref={messagesEndRef} />
    </div>
  );
};