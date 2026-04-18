// app/api/ai/route.ts
import { NextRequest, NextResponse } from 'next/server'

export async function POST(req: NextRequest) {
  const { action, ...payload } = await req.json()
  const apiKey = process.env.ANTHROPIC_API_KEY

  if (!apiKey) {
    return NextResponse.json({ error: 'ANTHROPIC_API_KEY not configured' }, { status: 500 })
  }

  let prompt = ''

  if (action === 'generate') {
    const { type, party1, party2, details, extraFields } = payload
    const fieldsText = extraFields ? Object.entries(extraFields).map(([k, v]) => `${k}: ${v}`).join('\n') : ''
    prompt = `You are a legal drafting assistant. Draft a complete, professional ${type} between "${party1}" (first party) and "${party2}" (second party).

Additional details provided:
${details || 'Standard terms apply'}
${fieldsText}

Requirements:
- Format with clear numbered sections (1. TITLE, 2. TITLE, etc.)
- Include: scope/purpose, payment/compensation (if applicable), term/duration, confidentiality clause, intellectual property (if applicable), termination clause, dispute resolution, governing law (India unless specified)
- End with a proper signature block with spaces for both parties and dates
- Keep language clear and practical for small businesses
- Do NOT use markdown formatting or asterisks
- Output plain text only, professional legal tone`
  } else if (action === 'review') {
    const { content, name } = payload
    prompt = `You are a contract risk analyst. Review this contract and provide a structured analysis.

CONTRACT: ${name}

${content}

Provide your analysis in exactly this format:
RISK LEVEL: [Low / Medium / High]

KEY RISKS:
• [Risk 1]
• [Risk 2]
• [Risk 3 if applicable]

MISSING CLAUSES:
• [Missing clause 1]
• [Missing clause 2 if any]

RECOMMENDATIONS:
• [Actionable tip 1]
• [Actionable tip 2]

SUMMARY:
[2-3 sentence plain English summary of the contract's overall quality and what to watch out for]

Be specific, concise, and practical for a small business owner. No generic advice.`
  } else if (action === 'improve') {
    const { content, instruction } = payload
    prompt = `You are a legal drafting expert. Improve or modify this contract based on the following instruction:

INSTRUCTION: ${instruction}

ORIGINAL CONTRACT:
${content}

Return the complete improved contract text. Plain text only, no markdown. Keep the same structure but apply the requested changes.`
  }

  try {
    const response = await fetch('https://api.anthropic.com/v1/messages', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'x-api-key': apiKey,
        'anthropic-version': '2023-06-01'
      },
      body: JSON.stringify({
        model: 'claude-opus-4-5',
        max_tokens: 2000,
        messages: [{ role: 'user', content: prompt }]
      })
    })

    if (!response.ok) {
      const err = await response.text()
      return NextResponse.json({ error: err }, { status: response.status })
    }

    const data = await response.json()
    const text = data.content?.map((b: { type: string; text?: string }) => b.type === 'text' ? b.text : '').join('') || ''
    return NextResponse.json({ text })
  } catch (error) {
    return NextResponse.json({ error: 'Failed to call AI service' }, { status: 500 })
  }
}
