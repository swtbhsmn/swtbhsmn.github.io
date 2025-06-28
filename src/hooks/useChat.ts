
import { useState, useEffect, useCallback } from 'react';
import { Message, ChatState } from '../types/chat';

const STORAGE_KEY = 'chat-messages';


const mockAPIResponse = async (userMessage: string,chatUrl:string): Promise<any> => {

  const response = await fetch(chatUrl, {
    method: "POST",
    headers: {
      "Content-Type": "application/json"
    },
    body: JSON.stringify({ question: userMessage })
  });

  const responses = await response.json();

  return responses;
};

export const useChat = (chatUrl:string) => {

  const [chatState, setChatState] = useState<ChatState>({
    messages: [],
    isOpen: false,
    isTyping: false,
  });

  // Load messages from localStorage on mount
  useEffect(() => {
    const savedMessages = localStorage.getItem(STORAGE_KEY);
    if (savedMessages) {
      try {
        const messages = JSON.parse(savedMessages).map((msg: any) => ({
          ...msg,
          timestamp: new Date(msg.timestamp)
        }));
        setChatState(prev => ({ ...prev, messages }));
      } catch (error) {
        console.error('Failed to load chat messages:', error);
      }
    }
  }, []);

  // Save messages to localStorage whenever messages change
  const saveMessages = useCallback((messages: Message[]) => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(messages));
  }, []);

  const addMessage = useCallback((content: string, role: 'user' | 'assistant',cached:boolean) => {
    const newMessage: Message = {
      id: Date.now().toString() + Math.random().toString(36).substr(2, 9),
      content,
      role,
      timestamp: new Date(),
      cached:cached
    };

    setChatState(prev => {
      const updatedMessages = [...prev.messages, newMessage];
      saveMessages(updatedMessages);
      return { ...prev, messages: updatedMessages };
    });

    return newMessage;
  }, [saveMessages]);

  const sendMessage = useCallback(async (content: string) => {
    if (!content.trim()) return;

    addMessage(content, 'user',false);
    setChatState(prev => ({ ...prev, isTyping: true }));
    
    try {
      const response = await mockAPIResponse(content,chatUrl);
      addMessage(response?.answer, 'assistant',response?.cached);
    } catch (error) {
      addMessage('Sorry, I encountered an error. Please try again.', 'assistant',false);
    } finally {
      setChatState(prev => ({ ...prev, isTyping: false }));
    }
  }, [addMessage]);

  const toggleChat = useCallback(() => {
    setChatState(prev => ({ ...prev, isOpen: !prev.isOpen }));
  }, []);

  const clearMessages = useCallback(() => {
    setChatState(prev => ({ ...prev, messages: [] }));
    localStorage.removeItem(STORAGE_KEY);
  }, []);

  return {
    messages: chatState.messages,
    isOpen: chatState.isOpen,
    isTyping: chatState.isTyping,
    sendMessage,
    toggleChat,
    clearMessages
  };
};