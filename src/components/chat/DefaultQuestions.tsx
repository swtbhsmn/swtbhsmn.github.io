import React from 'react';
import { MessageSquare, HelpCircle, Lightbulb, Settings } from 'lucide-react';

interface DefaultQuestionsProps {
  onSelectQuestion: (question: string) => void;
}

const defaultQuestions = [
  {
    id: 1,
    text: "Who is Swetabh Suman?",
    icon: MessageSquare,
    category: ""
  },
  {
    id: 2,
    text: "His most recent degree?",
    icon: Lightbulb,
    category: ""
  },
  {
    id: 3,
    text: "What has he built with Generative AI?",
    icon: Settings,
    category: ""
  }
];

export const DefaultQuestions: React.FC<DefaultQuestionsProps> = ({ onSelectQuestion }) => {
  return (
    <div className="p-4 space-y-3">
      <div className="text-center mb-4">
        <h4 className="text-sm font-medium text-gray-700 mb-1">Quick Start</h4>
        <p className="text-xs text-gray-500">Choose a question to get started</p>
      </div>
      
      <div className="grid grid-cols-1 gap-2">
        {defaultQuestions.map((question) => {
          const IconComponent = question.icon;
          return (
            <button
              key={question.id}
              onClick={() => onSelectQuestion(question.text)}
              className="group flex items-center gap-3 p-3 text-left bg-white hover:bg-gradient-to-r hover:from-blue-50 hover:to-purple-50 border border-gray-100 hover:border-blue-200 rounded-xl transition-all duration-200 hover:shadow-md"
            >
              <div className="flex-shrink-0 w-8 h-8 bg-gradient-to-br from-blue-100 to-purple-100 group-hover:from-blue-200 group-hover:to-purple-200 rounded-lg flex items-center justify-center transition-colors duration-200">
                <IconComponent size={16} className="text-blue-600 group-hover:text-blue-700" />
              </div>
              <div className="flex-1 min-w-0">
                <p className="text-sm font-medium text-gray-800 group-hover:text-gray-900 transition-colors duration-200">
                  {question.text}
                </p>
                <p className="text-xs text-gray-500 group-hover:text-gray-600 transition-colors duration-200">
                  {question.category}
                </p>
              </div>
              <div className="flex-shrink-0 opacity-0 group-hover:opacity-100 transition-opacity duration-200">
                <svg className="w-4 h-4 text-blue-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                </svg>
              </div>
            </button>
          );
        })}
      </div>
      
      <div className="pt-2 border-t border-gray-100">
        <p className="text-xs text-gray-400 text-center">
          Or type your own question below
        </p>
      </div>
    </div>
  );
};
