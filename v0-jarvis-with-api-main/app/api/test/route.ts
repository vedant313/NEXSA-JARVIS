export async function POST(req: Request) {
  try {
    const { test } = await req.json()

    if (test === "groq") {
      const apiKey = process.env.GROQ_API_KEY
      if (!apiKey) return Response.json({ message: "Groq API key not configured", status: "error" })
      return Response.json({ message: "Groq API is configured ✓", status: "success" })
    }

    if (test === "elevenlabs") {
      const apiKey = process.env.ELEVENLABS_API_KEY
      if (!apiKey) return Response.json({ message: "ElevenLabs API key not configured", status: "error" })
      return Response.json({ message: "ElevenLabs API is configured ✓", status: "success" })
    }

    if (test === "search") {
      const apiKey = process.env.SEARCHAPI_API_KEY
      if (!apiKey) return Response.json({ message: "Search API key not configured", status: "error" })
      return Response.json({ message: "Search API is configured ✓", status: "success" })
    }

    return Response.json({ message: "Unknown test", status: "error" })
  } catch (error: any) {
    return Response.json({ message: error.message, status: "error" })
  }
}
