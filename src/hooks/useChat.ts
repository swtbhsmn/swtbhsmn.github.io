
import { useState, useEffect, useCallback } from 'react';
import { Message, ChatState } from '../types/chat';

const STORAGE_KEY = 'chat-messages';



// Mock RAG/GPT API simulation with contextual responses
const mockAPIResponse = async (userMessage: string): Promise<string> => {
  // Simulate API delay
  await new Promise(resolve => setTimeout(resolve, 1000 + Math.random() * 2000));

  const message = userMessage.toLowerCase();

  // Contextual responses based on common questions
  if (message.includes('get started') || message.includes('getting started')) {
    return "Great question! To get started, you can explore the main features through the navigation menu. I recommend beginning with the dashboard to get an overview of all available tools and options. Would you like me to guide you through any specific feature?";
  }

  if (message.includes('features') || message.includes('what can')) {
    return "I'm glad you're interested in the features! This platform offers a comprehensive set of tools including real-time chat, document management, analytics dashboard, user management, and integration capabilities. Each feature is designed to streamline your workflow. Which specific feature would you like to learn more about?";
  }

  if (message.includes('settings') || message.includes('customize') || message.includes('configuration')) {
    return "You can customize your experience through the Settings panel. Here you'll find options for notifications, appearance themes, language preferences, privacy controls, and integration settings. To access settings, look for the gear icon in the top navigation. Is there a particular setting you'd like to adjust?";
  }

  if (message.includes('help') || message.includes('support') || message.includes('problem')) {
    return "I'm here to help! You can get support through several channels: this chat for immediate assistance, our comprehensive help documentation, video tutorials, or you can submit a support ticket for complex issues. What specific challenge are you facing? I'll do my best to provide a solution.";
  }

  // Generic contextual responses
  const response = await fetch('https://api.swetabh.com/portfolio/ask', {
    method: "POST",
    headers: {
      "Content-Type": "application/json"
    },
    body: JSON.stringify({ question: userMessage })
  });

  const responses = await response.json();

  return responses?.answer;
};

export const useChat = () => {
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

  const addMessage = useCallback((content: string, role: 'user' | 'assistant') => {
    const newMessage: Message = {
      id: Date.now().toString() + Math.random().toString(36).substr(2, 9),
      content,
      role,
      timestamp: new Date(),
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

    // Add user message
    addMessage(content, 'user');

    // Set typing indicator
    setChatState(prev => ({ ...prev, isTyping: true }));

    try {
      // Get AI response
      const response = await mockAPIResponse(content);
      addMessage(response, 'assistant');
    } catch (error) {
      addMessage('Sorry, I encountered an error. Please try again.', 'assistant');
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
    clearMessages,
  };
};