"use client"

export default function StatusIndicators({ isActive, isListening, isSpeaking }: any) {
  return (
    <div className="fixed top-4 right-4 flex flex-col gap-2 bg-black/60 border border-cyan-500/20 rounded-lg p-3">
      <div className="text-xs font-mono">
        <div className="text-cyan-400">
          <span className={`inline-block w-2 h-2 rounded-full mr-2 ${isActive ? "bg-green-400" : "bg-red-400"}`} />
          {isActive ? "ONLINE" : "OFFLINE"}
        </div>
        <div className="text-purple-400 mt-1">
          <span
            className={`inline-block w-2 h-2 rounded-full mr-2 ${isListening ? "bg-yellow-400 animate-pulse" : "bg-gray-600"}`}
          />
          {isListening ? "LISTENING" : "IDLE"}
        </div>
        <div className="text-green-400 mt-1">
          <span
            className={`inline-block w-2 h-2 rounded-full mr-2 ${isSpeaking ? "bg-cyan-400 animate-pulse" : "bg-gray-600"}`}
          />
          {isSpeaking ? "SPEAKING" : "READY"}
        </div>
      </div>
    </div>
  )
}
