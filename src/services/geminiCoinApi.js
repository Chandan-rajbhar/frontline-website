import {
  COIN_SHAPES,
  EDGE_STYLES,
  EMBLEM_PRESETS,
  METAL_FINISHES,
  PRODUCT_TYPES,
} from '../data/coinForgeConfig';

const REFERENCE_GEMINI_PROXY =
  typeof window !== 'undefined' && window.location.hostname === 'localhost'
    ? '/api/gemini'
    : 'https://frontline-3d-coins.pages.dev/api/gemini';
const USER_KEY_STORAGE = 'fl_gemini_api_key';

export function getSavedGeminiKey() {
  try {
    return localStorage.getItem(USER_KEY_STORAGE) || '';
  } catch {
    return '';
  }
}

export function saveGeminiKey(key) {
  try {
    if (key && key.trim()) {
      localStorage.setItem(USER_KEY_STORAGE, key.trim());
    } else {
      localStorage.removeItem(USER_KEY_STORAGE);
    }
  } catch {
    // ignore storage errors
  }
}

const RESPONSE_SCHEMA = {
  type: 'OBJECT',
  properties: {
    title: { type: 'STRING' },
    productType: {
      type: 'STRING',
      enum: PRODUCT_TYPES.map((p) => p.id),
    },
    shape: {
      type: 'STRING',
      enum: COIN_SHAPES.map((s) => s.id),
    },
    finish: {
      type: 'STRING',
      enum: METAL_FINISHES.map((f) => f.id),
    },
    edgeStyle: {
      type: 'STRING',
      enum: EDGE_STYLES.map((e) => e.id),
    },
    relief: {
      type: 'STRING',
      enum: ['3d-sculpted', '2d-classic'],
    },
    frontEmblem: { type: 'STRING' },
    backEmblem: { type: 'STRING' },
    frontTopText: { type: 'STRING' },
    frontBottomText: { type: 'STRING' },
    backTopText: { type: 'STRING' },
    backBottomText: { type: 'STRING' },
    centerTag: { type: 'STRING' },
    centerOverlay: { type: 'BOOLEAN' },
    edgeText: { type: 'STRING' },
    enamelPrimary: { type: 'STRING' },
    enamelSecondary: { type: 'STRING' },
    enamelAccent: { type: 'STRING' },
    enamelNames: { type: 'ARRAY', items: { type: 'STRING' } },
    epoxyDome: { type: 'BOOLEAN' },
    glowInDark: { type: 'BOOLEAN' },
    serialNumber: { type: 'STRING', nullable: true },
    ribbonColors: { type: 'ARRAY', items: { type: 'STRING' } },
    aiSummary: { type: 'STRING' },
  },
  required: ['frontEmblem', 'aiSummary'],
};

function buildPrompt(userWish, productType, currentDesign = null, editTarget = 'all') {
  const baseContext = `You are the Frontline Coins USA AI 3D Coin Architect.
Convert the user's request into a structured custom coin JSON specification.
Supported emblem presets: ${EMBLEM_PRESETS.join(', ')}.
Product type: ${productType}.
${
  currentDesign
    ? `Current design JSON: ${JSON.stringify(currentDesign)}\nEdit focus tab: ${editTarget}. Only modify fields relevant to the edit request while preserving other choices.`
    : ''
}
User wish: "${userWish}"
Return ONLY valid JSON matching the schema.`;
  return baseContext;
}

export async function generateCoinWithAI({
  userWish,
  productType,
  currentDesign = null,
  editTarget = 'all',
}) {
  const prompt = buildPrompt(userWish, productType, currentDesign, editTarget);
  const customKey = getSavedGeminiKey();

  if (customKey) {
    const directUrl = `https://generativelanguage.googleapis.com/v1beta/models/gemini-2.5-flash:generateContent?key=${encodeURIComponent(
      customKey
    )}`;
    const res = await fetch(directUrl, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        contents: [{ parts: [{ text: prompt }] }],
        generationConfig: {
          temperature: 0.2,
          responseMimeType: 'application/json',
          responseSchema: RESPONSE_SCHEMA,
        },
      }),
    });
    if (!res.ok) {
      const errText = await res.text();
      throw new Error(`Gemini API error (${res.status}): ${errText.slice(0, 180)}`);
    }
    const data = await res.json();
    const rawText = data?.candidates?.[0]?.content?.parts?.[0]?.text;
    if (!rawText) throw new Error('Gemini API returned an empty response.');
    return { design: JSON.parse(rawText), source: 'gemini-direct' };
  }

  const res = await fetch(REFERENCE_GEMINI_PROXY, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({
      prompt,
      temperature: 0.2,
      responseSchema: RESPONSE_SCHEMA,
    }),
  });

  if (!res.ok) {
    const errText = await res.text();
    throw new Error(`AI Forge endpoint error (${res.status}): ${errText.slice(0, 180)}`);
  }

  const data = await res.json();
  const rawText = data?.candidates?.[0]?.content?.parts?.[0]?.text;
  if (!rawText) throw new Error('AI Forge endpoint returned an empty response.');
  return { design: JSON.parse(rawText), source: 'frontline-proxy' };
}

/**
 * Deterministic local blueprint parser used ONLY as an explicit fallback
 * if the user chooses to apply local sculpting when the remote AI endpoint is unreachable.
 */
export function parseBlueprintLocally(wish, productType, baseDesign) {
  const lower = wish.toLowerCase();
  const quoted = [...wish.matchAll(/"([^"]+)"/g)].map((m) => m[1].toUpperCase());

  let finish = baseDesign.finish;
  if (lower.includes('polished gold') || lower.includes('gold')) finish = 'polished-gold';
  if (lower.includes('antique brass') || lower.includes('brass')) finish = 'antique-brass';
  if (lower.includes('silver')) finish = 'antique-silver';
  if (lower.includes('dual')) finish = 'dual-plated';
  if (lower.includes('tactical') || lower.includes('black')) finish = 'tactical-black';
  if (lower.includes('copper') || lower.includes('rose')) finish = 'rose-copper';

  let shape = baseDesign.shape;
  if (lower.includes('shield')) shape = 'shield';
  else if (lower.includes('star')) shape = 'star';
  else if (lower.includes('dog tag') || lower.includes('dogtag')) shape = 'dogtag';
  else if (lower.includes('hex')) shape = 'hexagon';
  else if (lower.includes('round')) shape = 'round';

  let edgeStyle = baseDesign.edgeStyle;
  if (lower.includes('rope')) edgeStyle = 'rope';
  else if (lower.includes('reed')) edgeStyle = 'reeded';
  else if (lower.includes('diamond')) edgeStyle = 'diamond';
  else if (lower.includes('flat')) edgeStyle = 'flat';

  let frontEmblem = baseDesign.frontEmblem;
  for (const preset of EMBLEM_PRESETS) {
    if (lower.includes(preset.replace('-', ' ')) || lower.includes(preset)) {
      frontEmblem = preset;
      break;
    }
  }

  let enamelPrimary = baseDesign.enamelPrimary;
  let enamelAccent = baseDesign.enamelAccent;
  if (lower.includes('crimson') || lower.includes('red')) enamelPrimary = '#8b1e24';
  if (lower.includes('blue') || lower.includes('navy')) enamelPrimary = '#132a4a';
  if (lower.includes('cyan') || lower.includes('neon')) enamelAccent = '#00f0ff';
  if (lower.includes('green') || lower.includes('olive')) enamelPrimary = '#343916';

  return {
    ...baseDesign,
    productType,
    finish,
    shape,
    edgeStyle,
    frontEmblem,
    enamelPrimary,
    enamelAccent,
    epoxyDome: lower.includes('epoxy') || lower.includes('dome') ? true : baseDesign.epoxyDome,
    glowInDark:
      lower.includes('glow') || lower.includes('neon') ? true : baseDesign.glowInDark,
    frontTopText: quoted[0] || baseDesign.frontTopText,
    frontBottomText: quoted[1] || baseDesign.frontBottomText,
    aiSummary: `Local 3D Sculpting Engine: ${finish.replace('-', ' ')} ${shape} ${productType.replace(
      '-',
      ' '
    )} with ${frontEmblem} emblem and ${edgeStyle} edge.`,
  };
}

/**
 * Part-targeted local edit fallback for Step 3 when the AI endpoint is unavailable.
 * Also parses structured "Key: Value" lines staged from Quick Tweaks.
 */
export function parseEditLocally(editWish, editTab, currentDesign) {
  const lines = editWish
    .split('\n')
    .map((l) => l.trim())
    .filter(Boolean);

  let next = { ...currentDesign };
  let matchedStructured = false;

  for (const line of lines) {
    const colonIdx = line.indexOf(':');
    if (colonIdx === -1) continue;
    const key = line.slice(0, colonIdx).trim().toLowerCase();
    const rawVal = line.slice(colonIdx + 1).trim();
    const cleanVal = rawVal.replace(/^"(.*)"$/, '$1');
    const valLower = cleanVal.toLowerCase();

    if (key === 'metal finish') {
      const found = METAL_FINISHES.find(
        (f) => f.label.toLowerCase() === valLower || f.id === valLower
      );
      if (found) {
        next.finish = found.id;
        matchedStructured = true;
      }
    } else if (key === 'silhouette shape') {
      const found = COIN_SHAPES.find(
        (s) => s.label.toLowerCase() === valLower || s.id === valLower
      );
      if (found) {
        next.shape = found.id;
        matchedStructured = true;
      }
    } else if (key === 'edge style') {
      const found = EDGE_STYLES.find(
        (e) => e.label.toLowerCase() === valLower || e.id === valLower
      );
      if (found) {
        next.edgeStyle = found.id;
        matchedStructured = true;
      }
    } else if (key === 'front top text') {
      next.frontTopText = cleanVal;
      matchedStructured = true;
    } else if (key === 'front bottom text') {
      next.frontBottomText = cleanVal;
      matchedStructured = true;
    } else if (key === 'back top text') {
      next.backTopText = cleanVal;
      matchedStructured = true;
    } else if (key === 'back bottom text') {
      next.backBottomText = cleanVal;
      matchedStructured = true;
    } else if (key === 'front emblem') {
      if (EMBLEM_PRESETS.includes(valLower)) {
        next.frontEmblem = valLower;
        matchedStructured = true;
      }
    } else if (key === 'back emblem') {
      if (EMBLEM_PRESETS.includes(valLower)) {
        next.backEmblem = valLower;
        matchedStructured = true;
      }
    } else if (key === 'enamel primary' && /^#[0-9a-fA-F]{6}$/.test(cleanVal)) {
      next.enamelPrimary = cleanVal;
      matchedStructured = true;
    } else if (key === 'enamel accent' && /^#[0-9a-fA-F]{6}$/.test(cleanVal)) {
      next.enamelAccent = cleanVal;
      matchedStructured = true;
    } else if (key === 'epoxy dome') {
      next.epoxyDome = valLower === 'enabled' || valLower === 'true';
      matchedStructured = true;
    } else if (key === 'glow-in-dark enamel') {
      next.glowInDark = valLower === 'enabled' || valLower === 'true';
      matchedStructured = true;
    } else if (key === 'relief') {
      next.relief = valLower.includes('3d') ? '3d-sculpted' : '2d-classic';
      matchedStructured = true;
    }
  }

  if (matchedStructured) {
    next.aiSummary = `Updated via Quick Tweaks (${next.finish.replace('-', ' ')}, ${next.shape}, ${
      next.edgeStyle
    }).`;
    return next;
  }

  const lower = editWish.toLowerCase();
  const quoted = [...editWish.matchAll(/"([^"]+)"/g)].map((m) => m[1].toUpperCase());
  const parsed = parseBlueprintLocally(editWish, currentDesign.productType, currentDesign);

  if (editTab === 'metal') {
    return {
      ...currentDesign,
      finish: parsed.finish,
      aiSummary: `Updated Metal Finish to ${parsed.finish.replace('-', ' ')} (Built-in 3D Sculpting Engine).`,
    };
  }
  if (editTab === 'edge') {
    return {
      ...currentDesign,
      edgeStyle: parsed.edgeStyle,
      edgeText: quoted[0] || currentDesign.edgeText,
      aiSummary: `Updated Coin Edge to ${parsed.edgeStyle} (Built-in 3D Sculpting Engine).`,
    };
  }
  if (editTab === 'enamel') {
    return {
      ...currentDesign,
      enamelPrimary: parsed.enamelPrimary,
      enamelAccent: parsed.enamelAccent,
      epoxyDome: parsed.epoxyDome,
      glowInDark: parsed.glowInDark,
      aiSummary: `Updated Enamel & Coating (Built-in 3D Sculpting Engine).`,
    };
  }
  if (editTab === 'rim-text') {
    return {
      ...currentDesign,
      frontTopText: quoted[0] || currentDesign.frontTopText,
      frontBottomText: quoted[1] || currentDesign.frontBottomText,
      aiSummary: `Updated Rim Text (Built-in 3D Sculpting Engine).`,
    };
  }
  if (editTab === 'back-art') {
    return {
      ...currentDesign,
      backEmblem:
        EMBLEM_PRESETS.find((e) => lower.includes(e.replace('-', ' ')) || lower.includes(e)) ||
        currentDesign.backEmblem,
      backTopText: quoted[0] || currentDesign.backTopText,
      backBottomText: quoted[1] || currentDesign.backBottomText,
      aiSummary: `Updated Back Side Art (Built-in 3D Sculpting Engine).`,
    };
  }
  if (editTab === 'front-art') {
    return {
      ...currentDesign,
      frontEmblem: parsed.frontEmblem,
      frontTopText: quoted[0] || currentDesign.frontTopText,
      frontBottomText: quoted[1] || currentDesign.frontBottomText,
      aiSummary: `Updated Front Center Emblem to ${parsed.frontEmblem} (Built-in 3D Sculpting Engine).`,
    };
  }
  if (editTab === 'hardware') {
    return {
      ...currentDesign,
      serialNumber: quoted[0] || currentDesign.serialNumber,
      aiSummary: `Updated Hardware / Serial Tag (Built-in 3D Sculpting Engine).`,
    };
  }

  return parsed;
}
