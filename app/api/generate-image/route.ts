import { NextRequest, NextResponse } from 'next/server'
import { experimental_generateImage as generateImage } from 'ai'
import { gateway } from '@ai-sdk/gateway'

export async function POST(request: NextRequest) {
  try {
    const { prompt, style, industry } = await request.json()

    if (!prompt) {
      return NextResponse.json(
        { error: 'Prompt is required' },
        { status: 400 }
      )
    }

    const styleDescriptions = {
      modern: 'modern, minimalist design with clean lines and subtle gradients',
      vibrant: 'vibrant, bold colors with high contrast and dynamic composition',
      elegant: 'elegant, luxury aesthetic with gold accents and sophisticated lighting',
      playful: 'playful, fun design with bright colors and friendly elements',
      professional: 'professional, corporate style with clean typography and structured layout',
    }

    const enhancedPrompt = `Create a marketing image for a ${industry} business: ${prompt}. 
Style: ${styleDescriptions[style as keyof typeof styleDescriptions] || 'professional'}.
The image should be suitable for social media marketing, high quality, visually appealing, 
and convey professionalism. No text in the image.`

    const { image } = await generateImage({
      model: gateway('fal/fal-ai/flux-pro/v1.1'),
      prompt: enhancedPrompt,
    })

    // Convert the image to a base64 data URL
    const imageUrl = `data:image/png;base64,${image.base64}`

    return NextResponse.json({ imageUrl })
  } catch (error) {
    console.error('Image generation error:', error)
    return NextResponse.json(
      { error: 'Failed to generate image. Please ensure fal integration is configured.' },
      { status: 500 }
    )
  }
}
