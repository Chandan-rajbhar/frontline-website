export default async function handler(req, res) {
  if (req.method !== 'POST') {
    return res.status(405).json({ error: 'Method not allowed' });
  }

  try {
    const body = typeof req.body === 'string' ? JSON.parse(req.body) : req.body;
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
      const data = await upstream.text();
      return res.status(upstream.status).setHeader('Content-Type', 'application/json').send(data);
    }

    const upstream = await fetch('https://frontline-3d-coins.pages.dev/api/gemini', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(body),
    });
    const data = await upstream.text();
    return res.status(upstream.status).setHeader('Content-Type', 'application/json').send(data);
  } catch (err) {
    return res.status(502).json({ error: err?.message || 'Proxy request failed' });
  }
}
