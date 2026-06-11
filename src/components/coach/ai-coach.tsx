'use client';

import { useState, useRef, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Card, CardContent } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Bot, User, Send, Sparkles, Mic, MicOff } from 'lucide-react';

interface Message {
  id: string;
  role: 'user' | 'assistant';
  content: string;
}

const initialMessages: Message[] = [
  {
    id: '1',
    role: 'assistant',
    content: "Hey! I'm your AI coach. I can help with workouts, nutrition, motivation, or anything fitness-related. What's on your mind?",
  },
];

const quickQuestions = [
  'What should I eat today?',
  'How to break a plateau?',
  'Is my protein enough?',
  'Should I do cardio?',
];

const aiResponses: Record<string, string> = {
  'what should i eat today': "Based on your profile (170cm, 72kg, muscle building), here's a recommended daily plan:\n\n**Breakfast:** Masala Oats with Whey Protein (350 cal, 35g protein)\n**Lunch:** Chicken Breast + Brown Rice + Veg Sabzi (550 cal, 45g protein)\n**Snack:** Greek Yogurt + Mixed Nuts (220 cal, 16g protein)\n**Dinner:** Paneer Tikka + Salad (340 cal, 24g protein)\n\nTotal: ~1,460 cal, 120g protein. Adjust portions to hit your 2,400 cal target.",
  'how to break a plateau': "To break through a plateau, try these evidence-based strategies:\n\n1. **Deload week** - Reduce volume by 40-50% for a week to recover\n2. **Change rep ranges** - Switch from 8-12 to 4-6 or 15-20 reps\n3. **Add progressive overload** - Increase weight by 2.5-5kg\n4. **Fix your diet** - Ensure you're in a proper calorie surplus/deficit\n5. **Sleep & recovery** - Aim for 7-9 hours; stress impacts progress\n\nWant me to adjust your current program?",
  'is my protein enough': "For muscle building at 72kg, you need **144-158g of protein daily** (2-2.2g/kg).\n\nYour current intake is ~120g — you're **24-38g short**.\n\n**Quick fixes:**\n- Add a scoop of whey (25g protein)\n- Add 200g Greek yogurt (20g protein)\n- Add 100g chicken breast (31g protein)\n- Add 100g paneer (18g protein)",
  'should i do cardio': "**Yes, but strategically.**\n\nFor muscle building: 2-3 sessions of 20-30 min LISS cardio/week\n- Improves cardiovascular health\n- Enhances recovery\n- Doesn't interfere with muscle gains\n\n**Best options:**\n- Incline walking (12 incline, 4 speed) — 25 min\n- Cycling — 20 min\n- After weights or on rest days\n\nAvoid HIIT if you're struggling to recover from weight training.",
};

export function AICoach() {
  const [messages, setMessages] = useState<Message[]>(initialMessages);
  const [input, setInput] = useState('');
  const [isRecording, setIsRecording] = useState(false);
  const [isTyping, setIsTyping] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages]);

  const handleSend = (text?: string) => {
    const message = (text || input).trim();
    if (!message) return;

    const userMsg: Message = { id: Date.now().toString(), role: 'user', content: message };
    setMessages((prev) => [...prev, userMsg]);
    setInput('');
    setIsTyping(true);

    setTimeout(() => {
      const lowerMsg = message.toLowerCase();
      let response = '';
      for (const [key, value] of Object.entries(aiResponses)) {
        if (lowerMsg.includes(key)) {
          response = value;
          break;
        }
      }
      if (!response) {
        response = "Great question! Based on your fitness profile and goals, here's my recommendation:\n\nFocus on consistency with your current program. Make sure you're:\n1. **Hitting your protein targets** daily (144-158g)\n2. **Sleeping 7-8 hours** for optimal recovery\n3. **Progressive overload** — add 2.5kg or 1 rep each week\n4. **Staying hydrated** — 3-4 litres of water daily\n\nTrack your progress for 2 weeks and let me know how it's going. I can adjust your plan based on results!";
      }
      setMessages((prev) => [...prev, { id: (Date.now() + 1).toString(), role: 'assistant', content: response }]);
      setIsTyping(false);
    }, 1500);
  };

  return (
    <div className="max-w-4xl mx-auto">
      <Card glass className="h-[calc(100vh-12rem)] flex flex-col">
        <CardContent className="p-0 flex-1 flex flex-col">
          <div className="p-4 border-b border-border/50 flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-emerald-400 to-cyan-400 flex items-center justify-center">
                <Sparkles className="w-5 h-5 text-white" />
              </div>
              <div>
                <div className="font-semibold">AI Coach</div>
                <div className="text-xs text-muted-foreground">Always here to help</div>
              </div>
            </div>
          </div>

          <div className="flex-1 overflow-y-auto p-4 space-y-4">
            {messages.map((msg) => (
              <motion.div
                key={msg.id}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                className={`flex gap-3 ${msg.role === 'user' ? 'justify-end' : ''}`}
              >
                {msg.role === 'assistant' && (
                  <div className="w-8 h-8 rounded-lg bg-primary/10 flex items-center justify-center flex-shrink-0">
                    <Bot className="w-4 h-4 text-primary" />
                  </div>
                )}
                <div className={`max-w-[75%] ${msg.role === 'user' ? 'order-1' : ''}`}>
                  <div className={`p-3 rounded-2xl text-sm whitespace-pre-line ${
                    msg.role === 'user'
                      ? 'bg-primary text-primary-foreground rounded-br-md'
                      : 'bg-secondary rounded-bl-md'
                  }`}>
                    {msg.content}
                  </div>
                </div>
                {msg.role === 'user' && (
                  <div className="w-8 h-8 rounded-lg bg-primary flex items-center justify-center flex-shrink-0">
                    <User className="w-4 h-4 text-primary-foreground" />
                  </div>
                )}
              </motion.div>
            ))}

            {isTyping && (
              <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="flex gap-3">
                <div className="w-8 h-8 rounded-lg bg-primary/10 flex items-center justify-center">
                  <Bot className="w-4 h-4 text-primary" />
                </div>
                <div className="bg-secondary rounded-2xl rounded-bl-md p-4">
                  <div className="flex gap-1">
                    {[0, 1, 2].map((i) => (
                      <motion.div
                        key={i}
                        className="w-2 h-2 rounded-full bg-muted-foreground"
                        animate={{ y: [0, -5, 0] }}
                        transition={{ duration: 0.6, repeat: Infinity, delay: i * 0.2 }}
                      />
                    ))}
                  </div>
                </div>
              </motion.div>
            )}
            <div ref={messagesEndRef} />
          </div>

          <div className="p-4 border-t border-border/50">
            <div className="flex gap-2 mb-3">
              {quickQuestions.map((q) => (
                <button
                  key={q}
                  onClick={() => handleSend(q)}
                  className="text-xs px-3 py-1.5 rounded-full bg-secondary hover:bg-secondary/80 text-muted-foreground hover:text-foreground transition-colors whitespace-nowrap"
                >
                  {q}
                </button>
              ))}
            </div>
            <div className="flex gap-2">
              <Input
                value={input}
                onChange={(e) => setInput(e.target.value)}
                onKeyDown={(e) => e.key === 'Enter' && handleSend()}
                placeholder="Ask your AI coach anything..."
                className="flex-1"
              />
              <Button variant="ghost" size="sm" onClick={() => setIsRecording(!isRecording)}>
                {isRecording ? <MicOff className="w-4 h-4 text-destructive" /> : <Mic className="w-4 h-4" />}
              </Button>
              <Button onClick={() => handleSend()} disabled={!input.trim()}>
                <Send className="w-4 h-4" />
              </Button>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
