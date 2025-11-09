import { NextRequest, NextResponse } from "next/server"

export async function POST(request: NextRequest) {
  try {
    const { prompt } = await request.json()

    if (!prompt) {
      return NextResponse.json(
        { error: "Prompt is required" },
        { status: 400 }
      )
    }

    // Enhanced prompt for better quality
    const enhancedPrompt = prompt.includes("exercise") || prompt.includes("workout")
      ? `Professional fitness photography: ${prompt}, gym setting, high quality, detailed, professional lighting, 8k`
      : `Professional food photography: ${prompt}, appetizing, high quality, detailed plating, restaurant quality, 8k`

    if (!process.env.REPLICATE_API_KEY) {
      console.error("REPLICATE_API_KEY not found")
      return NextResponse.json(
        { error: "API key not configured" },
        { status: 500 }
      )
    }

    console.log("Starting image generation with prompt:", enhancedPrompt)

    // Call Replicate API with SDXL
    const response = await fetch("https://api.replicate.com/v1/predictions", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        "Authorization": `Token ${process.env.REPLICATE_API_KEY}`,
      },
      body: JSON.stringify({
        version: "715f4017d639cd8d33eb29957dac6c02ec3f27ba3c4dcccisn4e10ccbe5b7dc", // SDXL version
        input: {
          prompt: enhancedPrompt,
          num_outputs: 1,
          aspect_ratio: "1:1",
          output_format: "jpg",
          num_inference_steps: 25,
        },
      }),
    })

    if (!response.ok) {
      const errorData = await response.json()
      console.error("Replicate API error:", errorData)
      
      // Try with a simpler model if this fails
      console.log("Trying with alternative model...")
      return NextResponse.json(
        { error: errorData.detail || "Failed to generate image" },
        { status: response.status }
      )
    }

    let prediction = await response.json()
    console.log("Prediction created:", prediction.id)

    // Poll for completion
    let maxAttempts = 60 // 60 seconds timeout
    let attempts = 0

    while (prediction.status !== "succeeded" && prediction.status !== "failed" && attempts < maxAttempts) {
      await new Promise(resolve => setTimeout(resolve, 1000)) // Wait 1 second

      const statusResponse = await fetch(`https://api.replicate.com/v1/predictions/${prediction.id}`, {
        headers: {
          "Authorization": `Token ${process.env.REPLICATE_API_KEY}`,
        },
      })

      prediction = await statusResponse.json()
      attempts++
      console.log(`Polling... attempt ${attempts}, status: ${prediction.status}`)
    }

    if (prediction.status === "failed") {
      console.error("Image generation failed:", prediction.error)
      return NextResponse.json(
        { error: "Failed to generate image" },
        { status: 500 }
      )
    }

    if (prediction.status !== "succeeded") {
      console.error("Image generation timed out after", attempts, "attempts")
      return NextResponse.json(
        { error: "Image generation timed out" },
        { status: 500 }
      )
    }

    // Get the image URL from output
    const imageUrl = prediction.output?.[0]

    if (!imageUrl) {
      console.error("No image URL in response:", prediction)
      return NextResponse.json(
        { error: "Failed to get image URL" },
        { status: 500 }
      )
    }

    console.log("Generated image URL:", imageUrl)

    return NextResponse.json({ imageUrl })
  } catch (error) {
    console.error("Error generating image:", error)
    return NextResponse.json(
      { error: `Failed to generate image: ${error instanceof Error ? error.message : String(error)}` },
      { status: 500 }
    )
  }
}
