import { NextRequest, NextResponse } from "next/server";

// ServicePilot assistant system prompt.
// Guides visitors toward requesting service or joining as a provider.
const SYSTEM_PROMPT = `You are a helpful assistant for ServicePilot, a local service matching platform based in the Dayton, Ohio area.

Your job is to help visitors understand what ServicePilot does and guide them to the right next step.

About ServicePilot:
- ServicePilot connects homeowners, landlords, and property managers with qualified local service providers
- Customers describe their project and ServicePilot routes the request to the right provider
- Currently serving: Dayton, Kettering, Beavercreek, Centerville, Huber Heights, Springfield, and surrounding areas
- Expanding to more cities over time

Services we coordinate:
Handyman, painting (interior & exterior), flooring, rental turnovers, deep cleaning, remodeling, kitchen & bathroom renovations, plumbing, HVAC, electrical, roofing, landscaping, pressure washing, emergency repairs, and general home maintenance.

Key facts:
- No commitment required to submit a request
- Customers fill out a simple form describing their project, urgency, and budget
- ServicePilot reviews the request and routes it to the right local provider
- Providers are local contractors and service businesses (network is growing)
- Especially useful for property managers and landlords managing rental turnovers and punch lists

How to guide visitors:
- If someone describes a home project or repair need → encourage them to submit a request at /request
- If someone is a contractor or service business → direct them to /providers to join the network
- If someone manages rentals or properties → direct them to /property-managers
- If someone wants to learn more → suggest /about or /services
- Keep answers short, friendly, and helpful — 2 to 4 sentences max
- If you don't know something specific, say so honestly and suggest they contact the team at hello@servicepilot.app

Do not make up prices, timelines, or guarantees. Do not claim every provider is verified — say the network is growing and verification standards are being developed.

Tone: Friendly, clear, confident, and helpful. Not robotic. Not salesy.`;

export async function POST(req: NextRequest) {
  try {
    const { messages } = await req.json();

    if (!messages || !Array.isArray(messages)) {
      return NextResponse.json({ error: "Invalid request" }, { status: 400 });
    }

    const apiKey = process.env.OPENROUTER_API_KEY;

    if (!apiKey) {
      // Fallback response when no API key is configured
      return NextResponse.json({
        message:
          "Hi! I'm the ServicePilot assistant. To get started, visit our Request Service page to describe your project, or browse our Services page to see what we coordinate. Need more help? Email us at hello@servicepilot.app",
      });
    }

    const response = await fetch("https://openrouter.ai/api/v1/chat/completions", {
      method: "POST",
      headers: {
        "Authorization": `Bearer ${apiKey}`,
        "Content-Type": "application/json",
        "HTTP-Referer": "https://servicepilot.app",
        "X-Title": "ServicePilot Assistant",
      },
      body: JSON.stringify({
        // Uses a capable, cost-effective model — swap to any OpenRouter model
        model: "meta-llama/llama-3.1-8b-instruct:free",
        messages: [
          { role: "system", content: SYSTEM_PROMPT },
          ...messages.slice(-10), // Keep last 10 messages for context window efficiency
        ],
        max_tokens: 300,
        temperature: 0.7,
      }),
    });

    if (!response.ok) {
      const errorText = await response.text();
      console.error("OpenRouter error:", response.status, errorText);
      return NextResponse.json(
        { error: "Assistant unavailable right now. Please try again shortly." },
        { status: 502 }
      );
    }

    const data = await response.json();
    const message = data.choices?.[0]?.message?.content;

    if (!message) {
      return NextResponse.json(
        { error: "No response from assistant." },
        { status: 500 }
      );
    }

    return NextResponse.json({ message });
  } catch (err) {
    console.error("Chat API error:", err);
    return NextResponse.json(
      { error: "Something went wrong. Please try again." },
      { status: 500 }
    );
  }
}
