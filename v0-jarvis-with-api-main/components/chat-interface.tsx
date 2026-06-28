"use client"

import { ScrollArea } from "@/components/ui/scroll-area"

export default function ChatInterface({ messages, currentInput, isLoading }: any) {
  return (
    <div className="w-full max-w-2xl">
      <ScrollArea className="h-64 border border-cyan-500/30 bg-black/40 rounded-lg p-4">
        <div className="space-y-3">
          {messages.length === 0 ? (
            <div className="text-sm text-gray-500 text-center py-8">Say "GalaxyX" or "JARVIS" to start...</div>
          ) : (
            messages.map((msg: any, i: number) => (
              <div key={i} className={`text-sm ${msg.role === "user" ? "text-cyan-300" : "text-green-300"}`}>
                <span className="font-mono text-xs text-gray-600">{msg.role === "user" ? "YOU" : "JARVIS"}: </span>
                <span>{msg.content}</span>
              </div>
            ))
          )}
          {isLoading && (
            <div className="text-sm text-yellow-400 animate-pulse">
              <span className="font-mono text-xs text-gray-600">JARVIS: </span>
              Processing...
            </div>
          )}
        </div>
      </ScrollArea>
    </div>
  )
}
