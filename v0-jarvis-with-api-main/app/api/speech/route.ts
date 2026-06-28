export async function POST(req: Request) {
  try {
    const { text } = await req.json()

    if (!text || typeof text !== "string") {
      return Response.json({ error: "Missing text in request body" }, { status: 400 })
    }

    const elevenLabsKey = process.env.ELEVENLABS_API_KEY

    if (!elevenLabsKey) {
      return Response.json({ error: "ElevenLabs API key not configured" }, { status: 500 })
    }

    const response = await fetch("https://api.elevenlabs.io/v1/text-to-speech/zT03pEAEi0VHKciJODfn", {
      method: "POST",
      headers: {
        "xi-api-key": elevenLabsKey,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        text,
        model_id: "eleven_multilingual_v2",
        voice_settings: {
          stability: 0.5,
          similarity_boost: 0.75,
        },
      }),
    })

    if (!response.ok) {
      const errorBody = await response.text()
      console.error("[v0] ElevenLabs response error:", response.status, errorBody)
      return Response.json({ error: `ElevenLabs error: ${response.status} ${response.statusText}` }, { status: response.status })
    }

    return new Response(await response.arrayBuffer(), {
      headers: { "Content-Type": "audio/mpeg" },
    })
  } catch (error: any) {
    console.error("Speech error:", error)
    return Response.json({ error: error.message }, { status: 500 })
  }
}
