import { ChatInterface } from "@/components/ai/chat-interface"

export default function AIAssistantPage() {
  return (
    <div className="flex h-full flex-col">
      <div className="border-b border-zinc-800 bg-black p-6">
        <h1 className="text-2xl font-bold text-white">AI Assistant</h1>
        <p className="mt-1 text-sm text-zinc-400">Get intelligent insights and answers about your projects and tasks</p>
      </div>
      <div className="flex-1 overflow-hidden">
        <ChatInterface />
      </div>
    </div>
  )
}
