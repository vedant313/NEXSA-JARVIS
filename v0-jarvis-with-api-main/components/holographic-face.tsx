"use client"

export default function HolographicFace({ isActive, isListening, isSpeaking }: any) {
  return (
    <div className="relative w-64 h-64 flex items-center justify-center">
      {/* Outer rotating ring */}
      <div
        className="absolute inset-0 rounded-full border-2 border-cyan-500/30 animate-spin"
        style={{ animationDuration: "4s" }}
      />

      {/* Middle ring */}
      <div
        className="absolute inset-4 rounded-full border border-purple-500/20 animate-spin"
        style={{ animationDuration: "6s", animationDirection: "reverse" }}
      />

      {/* Inner ring */}
      <div className="absolute inset-8 rounded-full border border-cyan-500/10 animate-pulse" />

      {/* Central eye/face area */}
      <div className="relative z-10 w-32 h-32 flex items-center justify-center">
        {/* Left pupil */}
        <div
          className={`absolute w-4 h-4 bg-cyan-400 rounded-full ${isListening ? "animate-pulse" : ""}`}
          style={{ left: "30%", animation: isSpeaking ? "pulse 0.5s infinite" : "" }}
        />

        {/* Right pupil */}
        <div
          className={`absolute w-4 h-4 bg-cyan-400 rounded-full ${isListening ? "animate-pulse" : ""}`}
          style={{ right: "30%", animation: isSpeaking ? "pulse 0.5s infinite" : "" }}
        />

        {/* Mouth */}
        <svg className="absolute bottom-8 w-12 h-6" viewBox="0 0 100 50">
          <path
            d={isSpeaking ? "M10,25 Q50,40 90,25" : "M10,25 Q50,30 90,25"}
            stroke="rgba(0,255,255,0.6)"
            strokeWidth="2"
            fill="none"
            style={{ transition: "all 0.2s ease" }}
          />
        </svg>
      </div>

      {/* Glow effect when active */}
      {isActive && (
        <div
          className="absolute inset-0 rounded-full animate-pulse"
          style={{
            boxShadow: isListening
              ? "0 0 50px rgba(255, 193, 7, 0.4), inset 0 0 40px rgba(147,112,219,0.2)"
              : "0 0 40px rgba(0,255,255,0.4), inset 0 0 40px rgba(147,112,219,0.2)",
          }}
        />
      )}

      {/* Status indicator pulse */}
      {isListening && (
        <div className="absolute bottom-0 left-1/2 transform -translate-x-1/2 w-3 h-3 bg-yellow-400 rounded-full animate-pulse" />
      )}
    </div>
  )
}
