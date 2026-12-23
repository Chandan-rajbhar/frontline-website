const rateLimitMap = new Map();

function isRateLimited(ip) {
  const now = Date.now();
  const windowMs = 60_000;
  const maxRequests = 25;
  const entry = rateLimitMap.get(ip) || { count: 0, start: now };
  if (now - entry.start > windowMs) {
    rateLimitMap.set(ip, { count: 1, start: now });
    return false;
  }
  entry.count += 1;
  rateLimitMap.set(ip, entry);
  return entry.count > maxRequests;
}

function sanitizeText(input, maxLen = 1000) {
  if (typeof input !== 'string') return '';
  return input.replace(/[<>]/g, '').trim().slice(0, maxLen);
}

export default async function handler(req, res) {
  if (req.method !== 'POST') {
    return res.status(405).json({ error: 'Method not allowed' });
  }

  const clientIp = req.headers['x-forwarded-for'] || req.socket?.remoteAddress || 'unknown';
  if (isRateLimited(String(clientIp))) {
    return res.status(429).json({ error: 'Too many requests. Please wait a moment.' });
  }

  try {
    const body = typeof req.body === 'string' ? JSON.parse(req.body) : req.body || {};
    const message = sanitizeText(body.message, 1000);
    const systemPrompt = sanitizeText(body.systemPrompt, 8000);
    const history = Array.isArray(body.history) ? body.history.slice(-8) : [];

    if (!message) {
      return res.status(400).json({ error: 'Message is required.' });
    }

    const envKey = process.env.GEMINI_API_KEY;
    if (!envKey) {
      return res.status(503).json({
        error: 'Chatbot LLM backend key is not configured on this server.',
        code: 'NO_SERVER_KEY',
      });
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
    if (!upstream.ok) {
      return res.status(upstream.status).json({ error: text.slice(0, 200) });
    }

    return res.status(200).setHeader('Content-Type', 'application/json').send(text);
  } catch (err) {
    return res.status(502).json({ error: err?.message || 'Chat service error' });
  }
}
