function sanitizeText(input, maxLen = 1000) {
  if (typeof input !== 'string') return '';
  return input.replace(/[<>]/g, '').trim().slice(0, maxLen);
}

export async function onRequestPost(context) {
  try {
    const body = await context.request.json();
    const message = sanitizeText(body?.message, 1000);
    const systemPrompt = sanitizeText(body?.systemPrompt, 8000);
    const history = Array.isArray(body?.history) ? body.history.slice(-8) : [];

    if (!message) {
      return new Response(JSON.stringify({ error: 'Message is required.' }), {
        status: 400,
        headers: { 'Content-Type': 'application/json' },
      });
    }

    const envKey = context.env?.GEMINI_API_KEY;
    if (!envKey) {
      return new Response(
        JSON.stringify({
          error: 'Chatbot LLM backend key is not configured on this server.',
          code: 'NO_SERVER_KEY',
        }),
        { status: 503, headers: { 'Content-Type': 'application/json' } }
      );
    }

    const contents = [
      ...history.map((m) => ({
        role: m.sender === 'user' ? 'user' : 'model',
        parts: [{ text: sanitizeText(m.text, 1000) }],
      })),
      { role: 'user', parts: [{ text: message }] },
    ];

    const upstream = await fetch(
      `https://generativelanguage.googleapis.com/v1beta/models/gemini-2.5-flash:generateContent?key=${encodeURIComponent(
        envKey
      )}`,
      {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          systemInstruction: { parts: [{ text: systemPrompt }] },
          contents,
          generationConfig: {
            temperature: 0.3,
            responseMimeType: 'application/json',
          },
        }),
      }
    );

    const text = await upstream.text();
    return new Response(text, {
      status: upstream.status,
      headers: { 'Content-Type': 'application/json' },
    });
  } catch (err) {
    return new Response(JSON.stringify({ error: err?.message || 'Chat service error' }), {
      status: 502,
      headers: { 'Content-Type': 'application/json' },
    });
  }
}
