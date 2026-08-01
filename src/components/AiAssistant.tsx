import React, { useState, useRef, useEffect } from 'react';
import { PortfolioProfile, ChatMessage } from '../types';
import { defaultChatPrompts } from '../data/portfolioData';
import { 
  Sparkles, 
  Send, 
  Bot, 
  User, 
  Trash2, 
  Copy, 
  Check, 
  HelpCircle,
  Zap,
  MessageSquare
} from 'lucide-react';

interface AiAssistantProps {
  profile: PortfolioProfile;
  darkMode: boolean;
}

export const AiAssistant: React.FC<AiAssistantProps> = ({ profile, darkMode }) => {
  const [messages, setMessages] = useState<ChatMessage[]>([
    {
      id: 'msg-1',
      sender: 'assistant',
      text: `Hello! I'm ${profile.name}'s official AI Portfolio Assistant. Ask me anything about Ishaan's technical background, projects, experience, or availability!`,
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
      suggestedQuestions: defaultChatPrompts
    }
  ]);
  const [input, setInput] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [copiedId, setCopiedId] = useState<string | null>(null);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages, isLoading]);

  const handleSendMessage = async (textToSend?: string) => {
    const promptText = textToSend || input;
    if (!promptText.trim() || isLoading) return;

    const userMsg: ChatMessage = {
      id: `usr-${Date.now()}`,
      sender: 'user',
      text: promptText,
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
    };

    setMessages(prev => [...prev, userMsg]);
    if (!textToSend) setInput('');
    setIsLoading(true);

    try {
      const response = await fetch('/api/chat', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          message: promptText,
          profileContext: profile
        })
      });

      const data = await response.json();
      const assistantMsg: ChatMessage = {
        id: `ast-${Date.now()}`,
        sender: 'assistant',
        text: data.reply || `Ishaan is a Senior Full Stack & AI Systems Engineer. You can email him directly at ${profile.email}.`,
        timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
      };

      setMessages(prev => [...prev, assistantMsg]);
    } catch (err) {
      console.error('Chat error:', err);
      setMessages(prev => [
        ...prev,
        {
          id: `err-${Date.now()}`,
          sender: 'assistant',
          text: `Ishaan specializes in React 19, TypeScript, Node.js, and GenAI. Feel free to contact him at ${profile.email}!`,
          timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
        }
      ]);
    } finally {
      setIsLoading(false);
    }
  };

  const handleCopyText = (id: string, text: string) => {
    navigator.clipboard.writeText(text);
    setCopiedId(id);
    setTimeout(() => setCopiedId(null), 2000);
  };

  const handleClearHistory = () => {
    setMessages([
      {
        id: `msg-${Date.now()}`,
        sender: 'assistant',
        text: `Chat history cleared. How can I help you regarding ${profile.name}'s portfolio?`,
        timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
        suggestedQuestions: defaultChatPrompts
      }
    ]);
  };

  return (
    <section id="ai-assistant" className="py-24 relative border-b border-white/10">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-16 pb-6 border-b border-white/10">
          <div>
            <div className="text-xs font-bold text-[#FF3E00] uppercase tracking-[0.3em] mb-2">
              05 // GENAI INTELLIGENCE
            </div>
            <h2 className="text-4xl sm:text-6xl font-black uppercase tracking-tighter">
              ASK AI ABOUT <span className={`text-transparent ${darkMode ? 'text-stroke-light' : 'text-stroke-dark'}`}>BACKGROUND</span>
            </h2>
          </div>
          <p className={`max-w-md text-xs sm:text-sm font-medium uppercase tracking-wider leading-relaxed ${
            darkMode ? 'text-white/50' : 'text-neutral-600'
          }`}>
            Instant recruiter Q&A regarding technical architecture, project choices, experience, or interview availability.
          </p>
        </div>

        {/* Chat Window Container */}
        <div className={`border overflow-hidden flex flex-col h-[580px] ${
          darkMode ? 'bg-[#121212] border-white/10' : 'bg-white border-black/10'
        }`}>
          
          {/* Chat Window Top Bar */}
          <div className={`p-4 border-b flex items-center justify-between ${
            darkMode ? 'border-white/10 bg-black/40' : 'border-black/10 bg-neutral-100'
          }`}>
            <div className="flex items-center gap-3">
              <div className="p-2 border border-white/10 bg-[#FF3E00] text-white">
                <Bot className="w-5 h-5" />
              </div>
              <div>
                <h3 className={`text-sm font-black uppercase tracking-wider flex items-center gap-2 ${
                  darkMode ? 'text-white' : 'text-neutral-900'
                }`}>
                  <span>{profile.name}'s AI Assistant</span>
                  <span className="flex h-2 w-2 relative">
                    <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-[#FF3E00] opacity-75"></span>
                    <span className="relative inline-flex rounded-full h-2 w-2 bg-[#FF3E00]"></span>
                  </span>
                </h3>
                <p className={`text-[10px] font-bold uppercase tracking-widest ${
                  darkMode ? 'text-white/40' : 'text-neutral-500'
                }`}>Powered by Gemini GenAI SDK</p>
              </div>
            </div>

            <button
              onClick={handleClearHistory}
              title="Clear Conversation"
              className={`p-2 border text-xs font-bold uppercase tracking-wider transition-colors flex items-center gap-1 ${
                darkMode 
                  ? 'border-white/10 hover:border-[#FF3E00] text-white/70 hover:text-white' 
                  : 'border-black/10 hover:border-[#FF3E00] text-neutral-700 hover:text-black'
              }`}
            >
              <Trash2 className="w-3.5 h-3.5" />
              <span className="hidden sm:inline">Reset</span>
            </button>
          </div>

          {/* Messages Container */}
          <div className="flex-1 p-4 sm:p-6 overflow-y-auto space-y-4">
            {messages.map((msg) => (
              <div
                key={msg.id}
                className={`flex gap-3 ${msg.sender === 'user' ? 'justify-end' : 'justify-start'}`}
              >
                {msg.sender === 'assistant' && (
                  <div className="w-8 h-8 border border-white/10 bg-[#FF3E00] text-white flex items-center justify-center shrink-0 mt-1">
                    <Bot className="w-4 h-4" />
                  </div>
                )}

                <div className={`max-w-[85%] sm:max-w-[75%] space-y-2 ${
                  msg.sender === 'user' ? 'items-end' : 'items-start'
                }`}>
                  <div className={`p-4 text-xs sm:text-sm leading-relaxed relative group ${
                    msg.sender === 'user'
                      ? 'bg-[#FF3E00] text-white font-medium'
                      : darkMode
                        ? 'bg-black/60 text-white/90 border border-white/10'
                        : 'bg-neutral-100 text-black border border-black/10'
                  }`}>
                    <p className="whitespace-pre-wrap">{msg.text}</p>
                    
                    {/* Copy Button */}
                    <button
                      onClick={() => handleCopyText(msg.id, msg.text)}
                      className="absolute top-2 right-2 opacity-0 group-hover:opacity-100 transition-opacity p-1 bg-black/40 text-white"
                      title="Copy message"
                    >
                      {copiedId === msg.id ? <Check className="w-3 h-3 text-[#FF3E00]" /> : <Copy className="w-3 h-3" />}
                    </button>
                  </div>

                  <span className={`text-[10px] font-bold uppercase tracking-widest block px-1 ${
                    darkMode ? 'text-white/40' : 'text-neutral-500'
                  }`}>
                    {msg.timestamp}
                  </span>

                  {/* Suggested Question Chips */}
                  {msg.suggestedQuestions && (
                    <div className="flex flex-wrap gap-2 pt-2">
                      {msg.suggestedQuestions.map((q, qIdx) => (
                        <button
                          key={qIdx}
                          onClick={() => handleSendMessage(q)}
                          className={`px-3 py-1.5 text-xs font-bold uppercase tracking-wider border transition-all text-left flex items-center gap-1.5 ${
                            darkMode 
                              ? 'border-white/10 bg-white/5 hover:border-[#FF3E00] hover:text-[#FF3E00] text-white/80' 
                              : 'border-black/20 bg-neutral-100 hover:border-[#FF3E00] hover:text-[#FF3E00] text-neutral-900'
                          }`}
                        >
                          <Zap className="w-3 h-3 text-[#FF3E00] shrink-0" />
                          <span>{q}</span>
                        </button>
                      ))}
                    </div>
                  )}
                </div>

                {msg.sender === 'user' && (
                  <div className="w-8 h-8 border border-white/10 bg-white/10 text-white flex items-center justify-center shrink-0 mt-1">
                    <User className="w-4 h-4" />
                  </div>
                )}
              </div>
            ))}

            {/* Loading Indicator */}
            {isLoading && (
              <div className="flex gap-3 justify-start">
                <div className="w-8 h-8 border border-white/10 bg-[#FF3E00] text-white flex items-center justify-center shrink-0">
                  <Bot className="w-4 h-4 animate-bounce" />
                </div>
                <div className="p-4 border border-white/10 bg-black/60 text-xs font-bold uppercase tracking-wider text-white/80 flex items-center gap-2">
                  <span className="w-2 h-2 bg-[#FF3E00] animate-ping" />
                  <span>Processing prompt...</span>
                </div>
              </div>
            )}

            <div ref={messagesEndRef} />
          </div>

          {/* Chat Input Box */}
          <div className="p-4 border-t border-white/10 bg-black/40">
            <form
              onSubmit={(e) => {
                e.preventDefault();
                handleSendMessage();
              }}
              className="flex items-center gap-2"
            >
              <input
                type="text"
                placeholder="Ask about projects, skills, or scheduling an interview..."
                value={input}
                onChange={(e) => setInput(e.target.value)}
                disabled={isLoading}
                className={`flex-1 px-4 py-3 text-xs sm:text-sm font-medium border outline-none transition-all ${
                  darkMode
                    ? 'bg-black/40 border-white/10 text-white focus:border-[#FF3E00] placeholder-white/30'
                    : 'bg-white border-black/10 text-black focus:border-[#FF3E00] placeholder-black/40'
                }`}
              />

              <button
                type="submit"
                disabled={!input.trim() || isLoading}
                className="px-6 py-3 bg-[#FF3E00] hover:bg-[#FF3E00]/90 disabled:opacity-50 text-white font-black text-xs uppercase tracking-wider flex items-center gap-1.5 transition-all"
              >
                <Send className="w-4 h-4" />
                <span className="hidden sm:inline">Send</span>
              </button>
            </form>
          </div>

        </div>

      </div>
    </section>
  );
};
