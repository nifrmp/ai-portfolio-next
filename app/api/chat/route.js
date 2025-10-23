import { projects } from "../../data/projects";

export async function POST(req) {
  try {
    const { message } = await req.json();
    const apiKey = process.env.OPENAI_API_KEY;
    if (!apiKey) {
      return new Response(
        JSON.stringify({ error: "Missing OPENAI_API_KEY" }),
        { status: 500 }
      );
    }

    // 🟢 Create a readable list of your projects for the AI to know
    const projectList = projects
      .map((p) => `• ${p.title}: ${p.desc} (${p.tech})`)
      .join("\n");

    // 🧠 The AI’s personality + knowledge context
    const system = `
You are Nicole Frimpong’s portfolio assistant.
You know the following projects and can discuss them clearly:
${projectList}

If users ask about Nicole, her projects, or skills, answer based on these.
If a project isn't mentioned here, politely say you don't have info about it yet.
Keep tone friendly, confident, and concise.
`;

    const body = {
      model: "gpt-4o-mini",
      messages: [
        { role: "system", content: system },
        { role: "user", content: message || "" },
      ],
      temperature: 0.7,
    };

    const resp = await fetch("https://api.openai.com/v1/chat/completions", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        "Authorization": `Bearer ${apiKey}`,
      },
      body: JSON.stringify(body),
    });

    if (!resp.ok) {
      const err = await resp.text();
      return new Response(
        JSON.stringify({ error: "Upstream error", detail: err }),
        { status: 500 }
      );
    }

    const data = await resp.json();
    const answer = data.choices?.[0]?.message?.content ?? "";
    return new Response(JSON.stringify({ answer }), {
      headers: { "Content-Type": "application/json" },
      status: 200,
    });
  } catch (e) {
    return new Response(
      JSON.stringify({ error: "Server error", detail: String(e) }),
      { status: 500 }
    );
  }
}

// ✅ Optional: simple GET route for browser testing
export async function GET() {
  return new Response(
    "✅ Chat API ready. Send POST requests to talk to Nicole’s AI assistant!",
    {
      status: 200,
      headers: { "Content-Type": "text/plain" },
    }
  );
}
