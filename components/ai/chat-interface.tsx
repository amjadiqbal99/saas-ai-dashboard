"use client"

import type React from "react"

import { useChat } from "ai/react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Card } from "@/components/ui/card"
import { Send, Sparkles, User } from "lucide-react"
import { useEffect, useRef } from "react"

export function ChatInterface() {
  const { messages, input, handleInputChange, handleSubmit, isLoading } = useChat({
    api: "/api/chat",
  })
  const messagesEndRef = useRef<HTMLDivElement>(null)

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" })
  }

  useEffect(() => {
    scrollToBottom()
  }, [messages])

  return (
    <div className="flex h-full flex-col">
      {/* Messages Area */}
      <div className="flex-1 space-y-4 overflow-y-auto p-6">
        {messages.length === 0 ? (
          <div className="flex h-full flex-col items-center justify-center text-center">
            <div className="mb-4 flex h-16 w-16 items-center justify-center rounded-full bg-indigo-600/10">
              <Sparkles className="h-8 w-8 text-indigo-500" />
            </div>
            <h3 className="mb-2 text-xl font-semibold text-white">AI Assistant</h3>
            <p className="max-w-md text-sm text-zinc-400">
              Ask me anything about your projects, tasks, or get insights and recommendations to improve your
              productivity.
            </p>
            <div className="mt-6 grid gap-2 sm:grid-cols-2">
              <Button
                variant="outline"
                className="border-zinc-800 bg-zinc-900 text-left text-zinc-300 hover:bg-zinc-800"
                onClick={() => {
                  const event = {
                    preventDefault: () => {},
                  } as React.FormEvent<HTMLFormElement>
                  handleInputChange({
                    target: { value: "What are my highest priority tasks?" },
                  } as React.ChangeEvent<HTMLInputElement>)
                  setTimeout(() => handleSubmit(event), 100)
                }}
              >
                What are my highest priority tasks?
              </Button>
              <Button
                variant="outline"
                className="border-zinc-800 bg-zinc-900 text-left text-zinc-300 hover:bg-zinc-800"
                onClick={() => {
                  const event = {
                    preventDefault: () => {},
                  } as React.FormEvent<HTMLFormElement>
                  handleInputChange({
                    target: { value: "Show me my project status overview" },
                  } as React.ChangeEvent<HTMLInputElement>)
                  setTimeout(() => handleSubmit(event), 100)
                }}
              >
                Show me my project status overview
              </Button>
              <Button
                variant="outline"
                className="border-zinc-800 bg-zinc-900 text-left text-zinc-300 hover:bg-zinc-800"
                onClick={() => {
                  const event = {
                    preventDefault: () => {},
                  } as React.FormEvent<HTMLFormElement>
                  handleInputChange({
                    target: { value: "Any overdue tasks I should know about?" },
                  } as React.ChangeEvent<HTMLInputElement>)
                  setTimeout(() => handleSubmit(event), 100)
                }}
              >
                Any overdue tasks I should know about?
              </Button>
              <Button
                variant="outline"
                className="border-zinc-800 bg-zinc-900 text-left text-zinc-300 hover:bg-zinc-800"
                onClick={() => {
                  const event = {
                    preventDefault: () => {},
                  } as React.FormEvent<HTMLFormElement>
                  handleInputChange({
                    target: { value: "Give me productivity tips" },
                  } as React.ChangeEvent<HTMLInputElement>)
                  setTimeout(() => handleSubmit(event), 100)
                }}
              >
                Give me productivity tips
              </Button>
            </div>
          </div>
        ) : (
          <>
            {messages.map((message) => (
              <div key={message.id} className={`flex gap-3 ${message.role === "user" ? "justify-end" : ""}`}>
                {message.role === "assistant" && (
                  <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-indigo-600/10">
                    <Sparkles className="h-4 w-4 text-indigo-500" />
                  </div>
                )}
                <Card
                  className={`max-w-[80%] border-zinc-800 p-4 ${
                    message.role === "user" ? "bg-indigo-600 text-white" : "bg-zinc-950 text-zinc-100"
                  }`}
                >
                  <p className="whitespace-pre-wrap text-sm leading-relaxed">{message.content}</p>
                </Card>
                {message.role === "user" && (
                  <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-zinc-800">
                    <User className="h-4 w-4 text-zinc-400" />
                  </div>
                )}
              </div>
            ))}
            {isLoading && (
              <div className="flex gap-3">
                <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-indigo-600/10">
                  <Sparkles className="h-4 w-4 animate-pulse text-indigo-500" />
                </div>
                <Card className="border-zinc-800 bg-zinc-950 p-4">
                  <div className="flex gap-1">
                    <div
                      className="h-2 w-2 animate-bounce rounded-full bg-zinc-500"
                      style={{ animationDelay: "0ms" }}
                    />
                    <div
                      className="h-2 w-2 animate-bounce rounded-full bg-zinc-500"
                      style={{ animationDelay: "150ms" }}
                    />
                    <div
                      className="h-2 w-2 animate-bounce rounded-full bg-zinc-500"
                      style={{ animationDelay: "300ms" }}
                    />
                  </div>
                </Card>
              </div>
            )}
            <div ref={messagesEndRef} />
          </>
        )}
      </div>

      {/* Input Area */}
      <div className="border-t border-zinc-800 bg-black p-4">
        <form onSubmit={handleSubmit} className="flex gap-2">
          <Input
            value={input}
            onChange={handleInputChange}
            placeholder="Ask me anything about your projects..."
            className="flex-1 border-zinc-800 bg-zinc-900 text-white placeholder:text-zinc-500"
            disabled={isLoading}
          />
          <Button type="submit" disabled={isLoading || !input.trim()} className="bg-indigo-600 hover:bg-indigo-700">
            <Send className="h-4 w-4" />
          </Button>
        </form>
      </div>
    </div>
  )
}
