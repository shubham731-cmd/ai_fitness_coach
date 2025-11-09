import { NextRequest, NextResponse } from "next/server"

export async function POST(request: NextRequest) {
  try {
    const { text } = await request.json()

    if (!text) {
      return NextResponse.json(
        { error: "Text is required" },
        { status: 400 }
      )
    }

    const truncatedText = text.slice(0, 1000)

    if (!process.env.ELEVENLABS_API_KEY) {
      console.error("ELEVENLABS_API_KEY not found")
      return NextResponse.json(
        { error: "API key not configured" },
        { status: 500 }
      )
    }

    // Use the newer v2 API endpoint with the new model
    const response = await fetch("https://api.elevenlabs.io/v1/text-to-speech/EXAVITQu4vr4xnSDxMaL", {
      method: "POST",
      headers: {
        "Accept": "audio/mpeg",
        "Content-Type": "application/json",
        "xi-api-key": process.env.ELEVENLABS_API_KEY,
      },
      body: JSON.stringify({
        text: truncatedText,
        model_id: "eleven_flash_v2_5", // NEW: Updated to newer model (free tier compatible)
        voice_settings: {
          stability: 0.5,
          similarity_boost: 0.75,
        },
      }),
    })

    if (!response.ok) {
      const errorText = await response.text()
      console.error("ElevenLabs API error:", response.status, errorText)
      
      // Better error message for users
      let userFriendlyError = "Failed to generate audio"
      try {
        const errorJson = JSON.parse(errorText)
        userFriendlyError = errorJson.detail?.message || userFriendlyError
      } catch (e) {
        userFriendlyError = errorText
      }
      
      return NextResponse.json(
        { error: userFriendlyError },
        { status: response.status }
      )
    }

    const audioBuffer = await response.arrayBuffer()

    return new NextResponse(audioBuffer, {
      headers: {
        "Content-Type": "audio/mpeg",
        "Content-Length": audioBuffer.byteLength.toString(),
      },
    })
  } catch (error) {
    console.error("Error generating speech:", error)
    return NextResponse.json(
      { error: `Failed to generate speech: ${error instanceof Error ? error.message : String(error)}` },
      { status: 500 }
    )
  }
}
