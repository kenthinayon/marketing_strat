import { NextRequest, NextResponse } from 'next/server'
import { generateText } from 'ai'
import { gateway } from '@ai-sdk/gateway'

export async function POST(request: NextRequest) {
  try {
    const { topic, tone, platform, industry, businessCategory } = await request.json()

    if (!topic) {
      return NextResponse.json(
        { error: 'Topic is required' },
        { status: 400 }
      )
    }

    const platformGuidelines = {
      instagram: 'Instagram (2200 chars max, use emojis and hashtags)',
      facebook: 'Facebook (engaging, can be longer, encourage comments)',
      twitter: 'Twitter/X (280 chars max, punchy and direct)',
      linkedin: 'LinkedIn (professional, thought leadership focused)',
      tiktok: 'TikTok (trendy, casual, use relevant slang)',
    }

    const toneDescriptions = {
      professional: 'professional and authoritative',
      casual: 'casual, friendly, and approachable',
      exciting: 'exciting, urgent, and action-oriented',
      inspiring: 'inspiring, motivational, and uplifting',
      humorous: 'witty, humorous, and entertaining',
    }

    const prompt = `You are a marketing expert for a ${businessCategory} business in the ${industry} industry.

Generate 3 unique marketing captions for the following:
- Topic: ${topic}
- Tone: ${toneDescriptions[tone as keyof typeof toneDescriptions] || 'professional'}
- Platform: ${platformGuidelines[platform as keyof typeof platformGuidelines] || 'social media'}

Requirements:
- Each caption should be complete and ready to post
- Include relevant emojis (2-4 per caption)
- Include 3-5 relevant hashtags at the end
- Make them engaging and action-oriented
- Tailor the language to the ${industry} industry
- Keep the ${businessCategory} context in mind

Format your response as JSON array with exactly 3 captions:
["caption 1", "caption 2", "caption 3"]

Only output the JSON array, nothing else.`

    const { text } = await generateText({
      model: gateway('openai/gpt-4o-mini'),
      prompt,
    })

    // Parse the response
    let captions: string[]
    try {
      // Clean the response - remove markdown code blocks if present
      let cleanedText = text.trim()
      if (cleanedText.startsWith('```json')) {
        cleanedText = cleanedText.slice(7)
      }
      if (cleanedText.startsWith('```')) {
        cleanedText = cleanedText.slice(3)
      }
      if (cleanedText.endsWith('```')) {
        cleanedText = cleanedText.slice(0, -3)
      }
      captions = JSON.parse(cleanedText.trim())
    } catch {
      // Fallback: split by newlines and clean up
      captions = text
        .split('\n')
        .filter(line => line.trim().length > 20)
        .slice(0, 3)
        .map(line => line.replace(/^\d+\.\s*/, '').replace(/^["']|["']$/g, ''))
    }

    return NextResponse.json({ captions })
  } catch (error) {
    console.error('Caption generation error:', error)
    return NextResponse.json(
      { error: 'Failed to generate captions' },
      { status: 500 }
    )
  }
}
