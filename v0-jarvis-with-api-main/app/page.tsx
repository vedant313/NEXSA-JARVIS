"use client"

import { useState, useRef, useEffect } from "react"
import HolographicFace from "@/components/holographic-face"
import VoiceControls from "@/components/voice-controls"
import ChatInterface from "@/components/chat-interface"

export default function Home() {
  const [isActive, setIsActive] = useState(false)
  const [isListening, setIsListening] = useState(false)
  const [isSpeaking, setIsSpeaking] = useState(false)
  const [messages, setMessages] = useState<Array<{ role: string; content: string }>>([])
  const [currentInput, setCurrentInput] = useState("")
  const [isLoading, setIsLoading] = useState(false)
  const recognitionRef = useRef<any>(null)

  // Initialize speech recognition
  useEffect(() => {
    if (typeof window !== "undefined") {
      const SpeechRecognition = window.webkitSpeechRecognition || window.SpeechRecognition
      if (SpeechRecognition) {
        recognitionRef.current = new SpeechRecognition()
        recognitionRef.current.continuous = true
        recognitionRef.current.interimResults = true
        recognitionRef.current.lang = "en-US"

        recognitionRef.current.onstart = () => setIsListening(true)
        recognitionRef.current.onend = () => setIsListening(false)

        recognitionRef.current.onresult = (event: any) => {
          let interim = ""
          for (let i = event.resultIndex; i < event.results.length; i++) {
            interim += event.results[i][0].transcript
          }

          setCurrentInput(interim)

          // Process final result - removed wake word requirement, now responds to any speech
          if (event.results[event.results.length - 1].isFinal) {
            const finalText = interim.trim()
            console.log("[v0] Final speech input:", finalText)

            if (finalText.length > 0) {
              handleUserInput(finalText)
            }

            setCurrentInput("")
          }
        }

        recognitionRef.current.onerror = (event: any) => {
          console.error("[v0] Speech recognition error:", event.error)
        }
      }
    }
  }, [])

  const handleUserInput = async (text: string) => {
    console.log("[v0] Processing user input:", text)
    setMessages((prev) => [...prev, { role: "user", content: text }])
    setCurrentInput("")
    setIsLoading(true)

    try {
      // Get AI response with Groq + Search API
      const chatRes = await fetch("/api/chat", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ query: text }),
      })

      if (!chatRes.ok) {
        throw new Error("Chat API failed")
      }

      const { response } = await chatRes.json()
      console.log("[v0] AI response:", response)

      setMessages((prev) => [...prev, { role: "assistant", content: response }])
      setIsLoading(false)

      // Speak the response
      await speakText(response)
    } catch (error) {
      console.error("[v0] Error:", error)
      setIsLoading(false)
      const errorMsg = "Sorry, I encountered an error. Please try again."
      setMessages((prev) => [...prev, { role: "assistant", content: errorMsg }])
      await speakText(errorMsg)
    }
  }

  const speakText = async (text: string) => {
    console.log("[v0] Starting text-to-speech:", text.substring(0, 50))
    setIsSpeaking(true)

    try {
      // Try ElevenLabs
      const speechRes = await fetch("/api/speech", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ text }),
      })

      if (speechRes.ok) {
        const audioBlob = await speechRes.blob()
        const audioUrl = URL.createObjectURL(audioBlob)
        const audio = new Audio(audioUrl)

        audio.onended = () => {
          console.log("[v0] Speech finished")
          setIsSpeaking(false)
          if (isActive) {
            recognitionRef.current?.start()
          }
        }

        audio.onerror = () => {
          console.error("[v0] Audio playback error")
          setIsSpeaking(false)
          fallbackSpeak(text)
        }

        audio.play().catch(() => {
          console.log("[v0] Using fallback speech synthesis")
          setIsSpeaking(false)
          fallbackSpeak(text)
        })
      } else {
        throw new Error("Speech API failed")
      }
    } catch (error) {
      console.error("[v0] Speech error:", error)
      fallbackSpeak(text)
    }
  }

  const fallbackSpeak = (text: string) => {
    console.log("[v0] Using browser speech synthesis")
    const utterance = new SpeechSynthesisUtterance(text)
    utterance.rate = 0.9
    utterance.pitch = 1.1
    utterance.volume = 1

    utterance.onend = () => {
      console.log("[v0] Browser speech finished")
      setIsSpeaking(false)
      if (isActive) {
        recognitionRef.current?.start()
      }
    }

    utterance.onerror = () => {
      console.error("[v0] Browser speech synthesis error")
      setIsSpeaking(false)
    }

    window.speechSynthesis.cancel()
    window.speechSynthesis.speak(utterance)
  }

  const toggleSystem = () => {
    console.log("[v0] Toggling system to:", !isActive)
    setIsActive(!isActive)

    if (!isActive) {
      recognitionRef.current?.start()
    } else {
      recognitionRef.current?.stop()
      window.speechSynthesis.cancel()
      setIsListening(false)
      setIsSpeaking(false)
    }
  }

  return (
    <div className="min-h-screen bg-black flex flex-col items-center justify-center p-4">
      {/* Main holographic display */}
      <div className="mb-12">
        <HolographicFace isActive={isActive} isListening={isListening} isSpeaking={isSpeaking} />
      </div>

      {/* Voice controls and status */}
      <VoiceControls isActive={isActive} isListening={isListening} isSpeaking={isSpeaking} onToggle={toggleSystem} />

      {/* Chat interface */}
      <ChatInterface messages={messages} currentInput={currentInput} isLoading={isLoading} />

      {/* Current input display */}
      {currentInput && (
        <div className="mt-8 text-center text-cyan-400/80 text-sm font-mono max-w-md">{currentInput}</div>
      )}
    </div>
  )
}
