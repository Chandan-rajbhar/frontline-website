export async function onRequestPost(context) {
  try {
    const body = await context.request.json();
    const envKey = context.env?.GEMINI_API_KEY;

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
      return new Response(await upstream.text(), {
        status: upstream.status,
        headers: { 'Content-Type': 'application/json' },
      });
    }

    const upstream = await fetch('https://frontline-3d-coins.pages.dev/api/gemini', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(body),
    });
    return new Response(await upstream.text(), {
      status: upstream.status,
      headers: { 'Content-Type': 'application/json' },
    });
  } catch (err) {
    return new Response(JSON.stringify({ error: err?.message || 'Proxy request failed' }), {
      status: 502,
      headers: { 'Content-Type': 'application/json' },
    });
  }
}
