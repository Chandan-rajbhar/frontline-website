function sanitizeText(input, maxLen = 1000) {
  if (typeof input !== 'string') return '';
  return input.replace(/[<>]/g, '').trim().slice(0, maxLen);
}

export async function handler(event) {
  if (event.httpMethod !== 'POST') {
    return { statusCode: 405, body: JSON.stringify({ error: 'Method not allowed' }) };
  }

  try {
    const body = JSON.parse(event.body || '{}');
    const message = sanitizeText(body.message, 1000);
    const systemPrompt = sanitizeText(body.systemPrompt, 8000);
    const history = Array.isArray(body.history) ? body.history.slice(-8) : [];

    if (!message) {
      return { statusCode: 400, body: JSON.stringify({ error: 'Message is required.' }) };
    }

    const envKey = process.env.GEMINI_API_KEY;
    if (!envKey) {
      return {
        statusCode: 503,
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          error: 'Chatbot LLM backend key is not configured on this server.',
          code: 'NO_SERVER_KEY',
        }),
      };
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

    return {
      statusCode: upstream.status,
      headers: { 'Content-Type': 'application/json' },
      body: await upstream.text(),
    };
  } catch (err) {
    return {
      statusCode: 502,
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ error: err?.message || 'Chat service error' }),
    };
  }
}
