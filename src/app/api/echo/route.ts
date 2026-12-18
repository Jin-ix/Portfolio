import { NextResponse } from "next/server";
import { buildGroundedFallbackAnswer, retrieveChunks } from "@/lib/echoKnowledge";

export async function POST(request: Request) {
  try {
    const body = (await request.json()) as { message?: unknown; history?: unknown };
    const message = typeof body.message === "string" ? body.message.trim() : "";

    if (!message || message.length > 1000) {
      return NextResponse.json(
        { error: "Please provide a non-empty question under 1000 characters." },
        { status: 400 },
      );
    }

    const retrieved = retrieveChunks(message, 4);
    const links = Array.from(
      new Map(retrieved.map((c) => [c.route, { label: c.title, href: c.route }])).values(),
    ).slice(0, 3);

    const apiKey = process.env.OPENROUTER_API_KEY;
    const model = process.env.OPENROUTER_MODEL || "openai/gpt-4o-mini";

    if (apiKey) {
      try {
        const context = retrieved
          .map((c) => `[${c.category}] ${c.title} (${c.route}):\n${c.content}`)
          .join("\n\n");

        const res = await fetch("https://openrouter.ai/api/v1/chat/completions", {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
            Authorization: `Bearer ${apiKey}`,
            "HTTP-Referer": "https://jinix-chacko.vercel.app",
            "X-Title": "Jinix Chacko Portfolio — Echo AI",
          },
          body: JSON.stringify({
            model,
            temperature: 0.25,
            max_tokens: 450,
            messages: [
              {
                role: "system",
                content:
                  "You are Echo, Jinix Chacko's friendly, concise portfolio assistant. Answer ONLY using the verified portfolio context provided below. Never invent dates, metrics, accuracy numbers, DOIs, or achievements. If something is not in the context, clearly say you do not have that verified information. Mention relevant portfolio routes when helpful.",
              },
              {
                role: "user",
                content: `Verified portfolio context:\n${context}\n\nVisitor question: ${message}`,
              },
            ],
          }),
        });

        if (res.ok) {
          const data = (await res.json()) as {
            choices?: Array<{ message?: { content?: string } }>;
          };
          const answer = data.choices?.[0]?.message?.content?.trim();
          if (answer) {
            return NextResponse.json({
              answer,
              links,
              mode: "openrouter",
            });
          }
        }
      } catch {
        // Fall through cleanly to grounded local RAG response
      }
    }

    const fallback = buildGroundedFallbackAnswer(message, retrieved);
    return NextResponse.json({
      answer: fallback,
      links,
      mode: "grounded-local",
    });
  } catch {
    return NextResponse.json(
      { error: "Unable to process your request right now." },
      { status: 500 },
    );
  }
}
