export async function handler(event) {
  if (event.httpMethod !== 'POST') {
    return { statusCode: 405, body: JSON.stringify({ error: 'Method not allowed' }) };
  }

  try {
    const body = JSON.parse(event.body || '{}');
    const envKey = process.env.GEMINI_API_KEY;

    if (envKey) {
      const upstream = await fetch(
        `https://generativelanguage.googleapis.com/v1beta/models/gemini-2.5-flash:generateContent?key=${encodeURIComponent(
          envKey
        )}`,
        {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({
            contents: [{ parts: [{ text: body?.prompt || '' }] }],
            generationConfig: {
              temperature: body?.temperature ?? 0.2,
              responseMimeType: 'application/json',
              ...(body?.responseSchema ? { responseSchema: body.responseSchema } : {}),
            },
          }),
        }
      );
      return {
        statusCode: upstream.status,
        headers: { 'Content-Type': 'application/json' },
        body: await upstream.text(),
      };
    }

    const upstream = await fetch('https://frontline-3d-coins.pages.dev/api/gemini', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(body),
    });
    return {
      statusCode: upstream.status,
      headers: { 'Content-Type': 'application/json' },
      body: await upstream.text(),
    };
  } catch (err) {
    return {
      statusCode: 502,
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ error: err?.message || 'Proxy request failed' }),
    };
  }
}
