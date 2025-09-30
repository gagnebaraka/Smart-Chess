"use client"

import { Card } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Send } from "lucide-react"
import { useState } from "react"

const messages = [
  { id: 1, user: "ChessMaster99", text: "Good luck!", time: "5:30" },
  { id: 2, user: "You", text: "You too!", time: "5:29" },
  { id: 3, user: "ChessMaster99", text: "Nice move", time: "4:15" },
]

export function GameChat() {
  const [message, setMessage] = useState("")

  const handleSend = () => {
    if (message.trim()) {
      console.log("Send message:", message)
      setMessage("")
    }
  }

  return (
    <Card className="bg-card/50 border-border/50 backdrop-blur-sm p-6 h-full flex flex-col">
      <h3 className="text-lg font-bold text-foreground mb-4">Chat</h3>

      {/* Messages */}
      <div className="flex-1 space-y-3 overflow-y-auto mb-4">
        {messages.map((msg) => (
          <div key={msg.id} className={`space-y-1 ${msg.user === "You" ? "text-right" : ""}`}>
            <div className="flex items-center gap-2 text-xs text-muted-foreground">
              {msg.user === "You" ? (
                <>
                  <span className="ml-auto">{msg.time}</span>
                  <span className="font-medium">{msg.user}</span>
                </>
              ) : (
                <>
                  <span className="font-medium">{msg.user}</span>
                  <span>{msg.time}</span>
                </>
              )}
            </div>
            <div
              className={`inline-block px-3 py-2 rounded-lg text-sm ${
                msg.user === "You"
                  ? "bg-neon-cyan/20 border border-neon-cyan/30 text-foreground"
                  : "bg-background/50 border border-border/50 text-foreground"
              }`}
            >
              {msg.text}
            </div>
          </div>
        ))}
      </div>

      {/* Input */}
      <div className="flex gap-2">
        <Input
          value={message}
          onChange={(e) => setMessage(e.target.value)}
          onKeyDown={(e) => e.key === "Enter" && handleSend()}
          placeholder="Type a message..."
          className="bg-background/50 border-border/50"
        />
        <Button
          onClick={handleSend}
          size="icon"
          className="bg-gradient-to-r from-neon-cyan to-neon-purple hover:opacity-90 text-white border-0"
        >
          <Send className="w-4 h-4" />
        </Button>
      </div>
    </Card>
  )
}
