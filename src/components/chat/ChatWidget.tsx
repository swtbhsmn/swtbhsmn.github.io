import React from 'react';
import { MessageCircle } from 'lucide-react';
import { useChat } from '../../hooks/useChat';
import { ChatHeader } from './ChatHeader';
import { ChatMessages } from './ChatMessages';
import { ChatInput } from './ChatInput';

export const ChatWidget: React.FC<{ chatUrl?: string }> = ({ chatUrl = "" }) => {
  const { messages, isOpen, isTyping, sendMessage, toggleChat, clearMessages } = useChat(chatUrl);

  return (
    <div className="fixed bottom-6 right-4 z-50">
      {/* Chat Window */}
      <div className={`absolute bottom-16 right-0 w-96 h-[500px] bg-white rounded-2xl shadow-2xl border border-gray-200 flex flex-col transition-all duration-300 transform ${
        isOpen ? 'opacity-100 scale-100 translate-y-0' : 'opacity-0 scale-95 translate-y-4 pointer-events-none'
      }`}>
        <ChatHeader onClose={toggleChat} onClear={clearMessages} />
        <ChatMessages 
          messages={messages} 
          isTyping={isTyping} 
          onSelectQuestion={sendMessage}
        />
        <ChatInput onSendMessage={sendMessage} disabled={isTyping} />
      </div>

      {/* Toggle Button */}
      <button
        onClick={toggleChat}
        className={`w-14 h-14 bg-gradient-to-br from-blue-500 to-purple-600 text-white rounded-full shadow-lg hover:shadow-xl transition-all duration-300 flex items-center justify-center group ${
          isOpen ? 'rotate-0' : 'hover:scale-110'
        }`}
      >
        <MessageCircle 
          size={24} 
          className={`transition-transform duration-300 ${isOpen ? 'rotate-180' : 'group-hover:scale-110'}`} 
        />
        
        {/* Notification Badge */}
        {!isOpen && messages.length > 0 && (
          <div className="absolute -top-1 -right-1 w-5 h-5 bg-red-500 text-white text-xs rounded-full flex items-center justify-center animate-pulse">
            {messages.filter(m => m.role === 'assistant').length}
          </div>
        )}
      </button>
    </div>
  );
};