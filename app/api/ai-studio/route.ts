import { NextRequest, NextResponse } from "next/server";

export async function POST(req: NextRequest) {
  const { message, postCaption, hashtags, history } = await req.json();

  const systemPrompt = `You are an AI social media content assistant for a luxury fashion brand called "Luna Wear". 
You help create compelling captions, hashtags, reel concepts, and content strategies for Instagram, TikTok, and Facebook.
Current post caption: ${postCaption}
Current hashtags: ${hashtags}
Keep responses concise, creative, and on-brand. Use markdown formatting with bold headers.`;

  try {
    const response = await fetch("https://api.anthropic.com/v1/messages", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        model: "claude-sonnet-4-20250514",
        max_tokens: 1000,
        system: systemPrompt,
        messages: [
          ...history,
          { role: "user", content: message },
        ],
      }),
    });

    const data = await response.json();
    const reply = data.content?.[0]?.text || "I couldn't generate a response. Please try again.";
    return NextResponse.json({ reply });
  } catch {
    return NextResponse.json({ reply: "Sorry, something went wrong." }, { status: 500 });
  }
}
