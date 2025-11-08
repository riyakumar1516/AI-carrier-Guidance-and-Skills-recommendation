import React, { useState, useEffect, useRef } from 'react';
import { GoogleGenAI, Chat } from '@google/genai';
import { useAuth } from '../hooks/useAuth';
import { MessageSquare, X, Send, Bot } from 'lucide-react';
import Spinner from './Spinner';
import { ChatMessage } from '../types';

const API_KEY = process.env.API_KEY;

const Chatbot: React.FC = () => {
  const { isAuthenticated, user } = useAuth();
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState<ChatMessage[]>([]);
  const [input, setInput] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const chatRef = useRef<Chat | null>(null);
  const messagesEndRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    if (isAuthenticated && user && !chatRef.current) {
      const ai = new GoogleGenAI({ apiKey: API_KEY! });
      chatRef.current = ai.chats.create({
        model: 'gemini-2.5-flash',
        config: {
            systemInstruction: `You are a friendly and encouraging AI career advisor. Your name is CompassBot. The user's name is ${user.name}, their current role is ${user.currentRole}, and their skills are ${user.skills.join(', ')}. Provide concise, helpful advice related to career development, skill learning, and job searching. Start the conversation by introducing yourself.`,
        },
      });
      // Start the conversation
      handleSendMessage("Hello!");
    }
  }, [isAuthenticated, user]);

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages]);

  const handleSendMessage = async (messageText: string) => {
    if (!messageText.trim() || !chatRef.current) return;

    const userMessage: ChatMessage = { role: 'user', text: messageText };
    setMessages((prev) => [...prev, userMessage]);
    setIsLoading(true);

    try {
      const response = await chatRef.current.sendMessage({ message: messageText });
      const modelMessage: ChatMessage = { role: 'model', text: response.text };
      setMessages((prev) => [...prev, modelMessage]);
    } catch (error) {
      console.error("Chatbot error:", error);
      const errorMessage: ChatMessage = { role: 'model', text: "Sorry, I'm having trouble connecting. Please try again later." };
      setMessages((prev) => [...prev, errorMessage]);
    } finally {
      setIsLoading(false);
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    handleSendMessage(input);
    setInput('');
  };

  if (!isAuthenticated) {
    return null;
  }

  return (
    <>
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="fixed bottom-6 right-6 bg-accent dark:bg-dark-accent text-white p-4 rounded-full shadow-lg hover:scale-110 transition-transform duration-300 z-50"
        aria-label="Toggle chatbot"
      >
        {isOpen ? <X size={24} /> : <MessageSquare size={24} />}
      </button>

      {isOpen && (
        <div className="fixed bottom-20 right-6 w-full max-w-sm h-full max-h-[600px] bg-secondary dark:bg-dark-secondary shadow-2xl rounded-lg flex flex-col z-40 border border-border-color dark:border-dark-border-color">
          <header className="p-4 border-b border-border-color dark:border-dark-border-color flex items-center gap-3">
            <Bot className="text-accent dark:text-dark-accent" />
            <h2 className="font-bold text-lg text-text-primary dark:text-dark-text-primary">CompassBot Assistant</h2>
          </header>

          <div className="flex-1 p-4 overflow-y-auto">
            <div className="flex flex-col gap-4">
              {messages.map((msg, index) => (
                <div key={index} className={`flex gap-2 ${msg.role === 'user' ? 'justify-end' : 'justify-start'}`}>
                  <div className={`max-w-xs md:max-w-md lg:max-w-lg p-3 rounded-lg ${msg.role === 'user' ? 'bg-accent dark:bg-dark-accent text-white' : 'bg-primary dark:bg-dark-primary'}`}>
                    <p className="text-sm" style={{ whiteSpace: 'pre-wrap' }}>{msg.text}</p>
                  </div>
                </div>
              ))}
              {isLoading && (
                 <div className="flex gap-2 justify-start">
                    <div className="max-w-xs p-3 rounded-lg bg-primary dark:bg-dark-primary">
                        <Spinner />
                    </div>
                </div>
              )}
              <div ref={messagesEndRef} />
            </div>
          </div>

          <form onSubmit={handleSubmit} className="p-4 border-t border-border-color dark:border-dark-border-color flex gap-2">
            <input
              type="text"
              value={input}
              onChange={(e) => setInput(e.target.value)}
              placeholder="Ask for career advice..."
              className="flex-1 shadow appearance-none border border-border-color dark:border-dark-border-color rounded w-full py-2 px-3 bg-primary dark:bg-dark-primary text-text-primary dark:text-dark-text-primary leading-tight focus:outline-none focus:shadow-outline focus:border-accent dark:focus:border-dark-accent"
              disabled={isLoading}
            />
            <button type="submit" disabled={isLoading || !input} className="bg-accent dark:bg-dark-accent text-white p-3 rounded-md disabled:opacity-50 hover:bg-opacity-80 transition">
              <Send size={16} />
            </button>
          </form>
        </div>
      )}
    </>
  );
};

export default Chatbot;