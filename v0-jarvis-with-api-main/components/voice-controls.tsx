"use client"

import { Button } from "@/components/ui/button"
import { Power } from "lucide-react"

export default function VoiceControls({ isActive, isListening, isSpeaking, onToggle }: any) {
  return (
    <div className="flex gap-6 mb-12">
      <Button
        onClick={onToggle}
        className={`rounded-full w-16 h-16 flex items-center justify-center transition-all ${
          isActive
            ? "bg-gradient-to-br from-cyan-500 to-purple-600 glow-cyan text-white"
            : "bg-gray-800 hover:bg-gray-700 text-gray-400"
        }`}
        title={isActive ? "Deactivate JARVIS" : "Activate JARVIS"}
      >
        <Power className="w-6 h-6" />
      </Button>

      {/* Wake word indicator */}
      <div className="flex items-center justify-center px-6 py-3 rounded-lg border border-purple-500/30 bg-purple-500/5 text-sm font-mono">
        {isActive ? (
          <>
            <span
              className={`w-2 h-2 rounded-full mr-2 ${isListening ? "bg-yellow-400 animate-pulse" : "bg-green-400"}`}
            />
            {isListening ? "LISTENING" : "ONLINE"}
          </>
        ) : (
          <>
            <span className="w-2 h-2 bg-red-400 rounded-full mr-2" />
            OFFLINE
          </>
        )}
      </div>

      {/* Speech status */}
      <div className="flex items-center justify-center px-6 py-3 rounded-lg border border-cyan-500/30 bg-cyan-500/5 text-sm font-mono">
        {isSpeaking ? (
          <>
            <span className="w-2 h-2 bg-cyan-400 rounded-full mr-2 animate-pulse" />
            SPEAKING
          </>
        ) : (
          <>
            <span className="w-2 h-2 bg-gray-500 rounded-full mr-2" />
            READY
          </>
        )}
      </div>
    </div>
  )
}
