"use client"

import { Card } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Bot, Send, Sparkles } from "lucide-react"
import { useState } from "react"

const initialMessages = [
  {
    id: 1,
    sender: "ai",
    text: "Hello! I'm your AI chess tutor. I've analyzed your recent games and I'm here to help you improve. What would you like to work on today?",
    time: "Just now",
  },
  {
    id: 2,
    sender: "user",
    text: "I keep losing material in the middlegame. Can you help?",
    time: "Just now",
  },
  {
    id: 3,
    sender: "ai",
    text: "Great question! I've noticed you tend to move pieces without checking for tactical threats. Let me show you some patterns to watch for. I recommend focusing on: 1) Checking for hanging pieces before each move, 2) Looking for opponent's threats, 3) Practicing tactical puzzles focused on pins and forks.",
    time: "Just now",
  },
]

export function TutorChat() {
  const [messages, setMessages] = useState(initialMessages)
  const [input, setInput] = useState("")

  const handleSend = () => {
    if (input.trim()) {
      const newMessage = {
        id: messages.length + 1,
        sender: "user",
        text: input,
        time: "Just now",
      }
      setMessages([...messages, newMessage])
      setInput("")

      // Simulate AI response
      setTimeout(() => {
        const aiResponse = {
          id: messages.length + 2,
          sender: "ai",
          text: "Let me analyze that for you. Based on your playing style and recent games, I recommend...",
          time: "Just now",
        }
        setMessages((prev) => [...prev, aiResponse])
      }, 1000)
    }
  }

  return (
    <Card className="bg-card/50 border-border/50 backdrop-blur-sm p-6 h-[600px] flex flex-col">
      <div className="flex items-center gap-3 mb-6 pb-4 border-b border-border/50">
        <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-neon-cyan/20 to-neon-purple/20 border border-neon-cyan/30 flex items-center justify-center">
          <Bot className="w-6 h-6 text-neon-cyan" />
        </div>
        <div>
          <h3 className="text-lg font-bold text-foreground">AI Chess Tutor</h3>
          <p className="text-sm text-muted-foreground">Powered by advanced chess AI</p>
        </div>
      </div>

      {/* Messages */}
      <div className="flex-1 overflow-y-auto space-y-4 mb-4">
        {messages.map((message) => (
          <div key={message.id} className={`flex ${message.sender === "user" ? "justify-end" : "justify-start"}`}>
            <div className={`max-w-[80%] ${message.sender === "user" ? "order-2" : "order-1"}`}>
              <div
                className={`p-4 rounded-lg ${
                  message.sender === "ai"
                    ? "bg-gradient-to-br from-neon-cyan/20 to-neon-purple/20 border border-neon-cyan/30"
                    : "bg-background/50 border border-border/50"
                }`}
              >
                {message.sender === "ai" && (
                  <div className="flex items-center gap-2 mb-2">
                    <Sparkles className="w-4 h-4 text-neon-cyan" />
                    <span className="text-xs font-medium text-neon-cyan">AI Tutor</span>
                  </div>
                )}
                <p className="text-sm text-foreground leading-relaxed">{message.text}</p>
              </div>
              <p className="text-xs text-muted-foreground mt-1 px-2">{message.time}</p>
            </div>
          </div>
        ))}
      </div>

      {/* Input */}
      <div className="flex gap-2">
        <Input
          value={input}
          onChange={(e) => setInput(e.target.value)}
          onKeyDown={(e) => e.key === "Enter" && handleSend()}
          placeholder="Ask your AI tutor anything..."
          className="bg-background/50 border-border/50"
        />
        <Button
          onClick={handleSend}
          className="bg-gradient-to-r from-neon-cyan to-neon-purple hover:opacity-90 text-white border-0"
        >
          <Send className="w-4 h-4" />
        </Button>
      </div>
    </Card>
  )
}
