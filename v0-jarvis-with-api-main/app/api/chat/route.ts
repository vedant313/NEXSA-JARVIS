const groqApiKey = process.env.GROQ_API_KEY
const searchApiKey = process.env.SEARCHAPI_API_KEY

export async function POST(req: Request) {
  try {
    const { query } = await req.json()

    if (!query || typeof query !== "string") {
      return Response.json({ error: "Missing query in request body" }, { status: 400 })
    }

    if (!groqApiKey) {
      return Response.json({ error: "Groq API key not configured" }, { status: 500 })
    }

    let context = ""
    if (searchApiKey) {
      try {
        const searchRes = await fetch(
          `https://www.searchapi.io/api/v1/search?q=${encodeURIComponent(query)}&api_key=${searchApiKey}`,
        )
        const searchData = await searchRes.json()
        if (searchData.organic_results && searchData.organic_results.length > 0) {
          context = searchData.organic_results
            .slice(0, 5)
            .map((r: any) => `${r.title}: ${r.snippet}`)
            .join(" | ")
        }
      } catch (e) {
        console.error("[v0] Search API error:", e)
      }
    }

    const groqResponse = await fetch("https://api.groq.com/openai/v1/chat/completions", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${groqApiKey}`,
      },
      body: JSON.stringify({
        model: "llama-3.1-8b-instant",
        messages: [
          {
            role: "system",
            content:
              "You are GalaxyX, a JARVIS-style AI assistant with a calm, confident British accent personality. You provide accurate, concise responses. Be helpful and speak naturally. Keep responses short and conversational.",
          },
          {
            role: "user",
            content: `${context ? `Real-time information from search:\n${context}\n\n` : ""}User question: ${query}`,
          },
        ],
        max_tokens: 200,
        temperature: 0.7,
      }),
    })

    const groqData = await groqResponse.json()

    if (!groqResponse.ok) {
      console.error("[v0] Groq error:", groqData)
      return Response.json({ error: groqData.error?.message || "Groq API error" }, { status: groqResponse.status })
    }

    const text = groqData.choices[0]?.message?.content || "I couldn't generate a response."

    return Response.json({ response: text.trim() })
  } catch (error: any) {
    console.error("[v0] Chat error:", error)
    return Response.json({ error: error.message }, { status: 500 })
  }
}
