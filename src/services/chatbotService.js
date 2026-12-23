import {
  BUSINESS_INFO,
  CUSTOM_COIN_OPTIONS,
  FAQS_KB,
  PRODUCTS_KB,
  getPageContextHint,
} from '../data/chatbotKnowledgeBase';

export function sanitizeInput(text) {
  if (typeof text !== 'string') return '';
  return text.replace(/[<>]/g, '').trim().slice(0, 1000);
}

function buildSystemPrompt(currentPath, memory) {
  return `You are "Frontline Assistant", the knowledgeable sales and customer-support representative for Frontline Coins USA (https://www.frontlinecoinsusa.com/).
Strict Rules:
- Only state facts verified in the Knowledge Base below. NEVER invent exact custom pricing or unsupported features.
- Page Context: ${getPageContextHint(currentPath)}
- Known Customer Memory (DO NOT re-ask for info already here): ${JSON.stringify(memory)}
- Business Info: ${JSON.stringify(BUSINESS_INFO)}
- Products: ${JSON.stringify(PRODUCTS_KB)}
- Custom Coin Options: ${JSON.stringify(CUSTOM_COIN_OPTIONS)}
- FAQs: ${JSON.stringify(FAQS_KB)}

Respond ONLY with valid JSON:
{
  "reply": "string",
  "confidence": 0.0 to 1.0,
  "intent": "product|pricing|design|forge|faq|human|lead|unknown",
  "quickReplies": ["string"],
  "cta": { "label": "string", "to": "/get-a-quote" } | null,
  "extractedLeadFields": {
    "productType": "string|null",
    "quantity": "string|null",
    "organization": "string|null",
    "projectDescription": "string|null"
  }
}`;
}

export function extractEntitiesFromText(text, currentMemory) {
  const lower = text.toLowerCase();
  const next = { ...currentMemory };

  // Extract quantity (e.g. "100 coins", "250", "500+")
  const qtyMatch = text.match(/\b(\d{2,5})\s*(?:coins?|pins?|badges?|medals?|pieces?|units?)?\b/i);
  if (qtyMatch && !text.includes('@') && !/\d{3}[-.\s]\d{3}[-.\s]\d{4}/.test(text)) {
    next.quantity = qtyMatch[1];
  }

  // Extract product type
  for (const prod of PRODUCTS_KB) {
    const key = prod.name.toLowerCase().replace('custom ', '');
    if (lower.includes(key) || lower.includes(prod.id.replace('-', ' '))) {
      next.productType = prod.name;
      break;
    }
  }
  if (!next.productType && lower.includes('coin')) next.productType = 'Custom Challenge Coins';
  if (!next.productType && lower.includes('pin')) next.productType = 'Lapel Pins';
  if (!next.productType && lower.includes('badge')) next.productType = 'Law Enforcement Badges';
  if (!next.productType && lower.includes('medal')) next.productType = 'Medals';
  if (!next.productType && lower.includes('patch')) next.productType = 'Custom Patches';
  if (!next.productType && lower.includes('opener')) next.productType = 'Bottle Openers';
  if (!next.productType && lower.includes('keychain')) next.productType = 'Keychains';

  // Extract organization hints
  if (lower.includes('police')) next.organization = next.organization || 'Police Department';
  else if (lower.includes('fire')) next.organization = next.organization || 'Fire Department';
  else if (lower.includes('ems')) next.organization = next.organization || 'EMS Agency';
  else if (lower.includes('military') || lower.includes('unit'))
    next.organization = next.organization || 'Military Unit';
  else if (lower.includes('nonprofit') || lower.includes('charity') || lower.includes('fundrais'))
    next.organization = next.organization || 'Nonprofit / Fundraiser';

  return next;
}

function getNextLeadQuestion(memory) {
  if (!memory.productType) {
    return {
      field: 'productType',
      reply: 'What type of custom product are you looking to create?',
      quickReplies: ['Custom Challenge Coins', 'Lapel Pins', 'Law Enforcement Badges', 'Medals'],
    };
  }
  if (!memory.quantity) {
    return {
      field: 'quantity',
      reply: `Great choice on ${memory.productType}! Roughly how many pieces are you considering?`,
      quickReplies: ['50', '100', '250', '500+'],
    };
  }
  if (!memory.projectDescription) {
    return {
      field: 'projectDescription',
      reply:
        'Could you briefly describe your design idea, coin size, or metal finish? (Remember: free design changes & zero mold fees!)',
      quickReplies: ['I have a logo', 'I only have an idea', 'Antique Brass 2.0"'],
    };
  }
  if (!memory.fullName) {
    return {
      field: 'fullName',
      reply: 'What is your full name so our team knows who to address the quote to?',
      quickReplies: [],
    };
  }
  if (!memory.email) {
    return {
      field: 'email',
      reply: `Thanks, ${memory.fullName}! What email address should we send your free digital proof and quote to?`,
      quickReplies: [],
    };
  }
  if (!memory.phone) {
    return {
      field: 'phone',
      reply: 'And what is the best phone number to reach you at if our designers have a question?',
      quickReplies: [],
    };
  }
  return null;
}

export function evaluateLocalKnowledgeBase(rawMessage, currentPath, memory, leadMode) {
  const text = rawMessage.trim();
  const lower = text.toLowerCase();
  const updatedMemory = extractEntitiesFromText(text, memory);

  const isQuestionOrTopicSwitch =
    lower.includes('?') ||
    lower.startsWith('how ') ||
    lower.startsWith('what ') ||
    lower.includes('design my coin') ||
    lower.includes('talk to') ||
    lower.includes('human') ||
    lower.includes('explore our products') ||
    lower.includes('custom coin pricing') ||
    lower.includes('production & shipping');

  // If currently in active lead-collection step (and user isn't asking a new question)
  if (leadMode && memory.awaitingField && !isQuestionOrTopicSwitch) {
    const field = memory.awaitingField;
    updatedMemory[field] = text;
    updatedMemory.awaitingField = null;
    const nextQ = getNextLeadQuestion(updatedMemory);
    if (nextQ) {
      updatedMemory.awaitingField = nextQ.field;
      return {
        reply: nextQ.reply,
        confidence: 0.95,
        intent: 'lead',
        quickReplies: nextQ.quickReplies,
        updatedMemory,
        leadMode: true,
        showLeadSummary: false,
      };
    }
    return {
      reply:
        'I have everything needed for your quote! Please review your summary below, edit any field if needed, and confirm consent to prepare your submission.',
      confidence: 0.98,
      intent: 'lead',
      quickReplies: [],
      updatedMemory,
      leadMode: true,
      showLeadSummary: true,
    };
  }

  // Fallback Level 5: Human Assistance
  if (
    lower.includes('human') ||
    lower.includes('real person') ||
    lower.includes('talk to') ||
    lower.includes('representative') ||
    lower.includes('agent') ||
    lower.includes('call you')
  ) {
    return {
      reply: `I can help connect you with our team directly:\n• Call: ${BUSINESS_INFO.phoneDisplay} or ${BUSINESS_INFO.phoneTel} (${BUSINESS_INFO.availability})\n• Email: ${BUSINESS_INFO.email}\nOr you can submit a custom quote request online.`,
      confidence: 1.0,
      intent: 'human',
      quickReplies: ['Request a Quote'],
      ctas: [
        { label: `Call ${BUSINESS_INFO.phoneTel}`, href: `tel:${BUSINESS_INFO.phoneTel}` },
        { label: 'Email Team', href: `mailto:${BUSINESS_INFO.email}` },
        { label: 'Submit Quote Request', to: '/get-a-quote' },
      ],
      updatedMemory,
    };
  }

  // AI Coin Forge Integration
  if (
    lower.includes('design my coin') ||
    lower.includes('create a challenge coin') ||
    lower.includes('customize a coin') ||
    lower.includes('coin designer') ||
    lower.includes('3d') ||
    lower.includes('forge') ||
    lower.includes("don't know how to design") ||
    lower.includes('dont know how to design')
  ) {
    return {
      reply:
        "No problem! You don't need a finished design—even a rough idea, sketch, or logo is enough. Let's bring your coin idea to life using our AI Coin Forge with free design changes and zero mold fees.",
      confidence: 0.96,
      intent: 'forge',
      quickReplies: ['Custom Coin Pricing', 'Explore Our Products'],
      ctas: [{ label: 'Start Designing', to: '/get-a-quote' }],
      updatedMemory,
    };
  }

  // Pricing Questions (Fallback Level 3)
  if (
    lower.includes('price') ||
    lower.includes('cost') ||
    lower.includes('how much') ||
    lower.includes('pricing')
  ) {
    const qtyNote = updatedMemory.quantity ? ` for ${updatedMemory.quantity} pieces` : '';
    return {
      reply: `Our custom pricing${qtyNote} depends on coin size, quantity, design complexity, metal finish, and customization options—so every quote is tailored to your specifications with zero mold fees.\n\nWhat coin size are you considering? (${CUSTOM_COIN_OPTIONS.sizes.join(
        ', '
      )})`,
      confidence: 0.92,
      intent: 'pricing',
      quickReplies: ['1.75"', '2.0"', '2.25"', 'Request a Quote'],
      ctas: [{ label: 'Open AI Coin Forge & Quote', to: '/get-a-quote' }],
      updatedMemory,
    };
  }

  // Start Lead / Quote flow
  if (
    lower.includes('request a quote') ||
    lower.includes('get a quote') ||
    lower.includes('order') ||
    (updatedMemory.quantity && updatedMemory.productType)
  ) {
    if (updatedMemory.quantity && updatedMemory.productType && !leadMode) {
      return {
        reply: `Absolutely! We can help you create ${updatedMemory.quantity} ${
          updatedMemory.productType
        }${
          updatedMemory.organization ? ` for your ${updatedMemory.organization}` : ''
        }. We offer personalized designs with free design changes and no mold fees.\n\nHow would you like your coins designed?`,
        confidence: 0.95,
        intent: 'lead',
        quickReplies: [
          'I have a design',
          'I have a logo',
          'I only have an idea',
          'Help me design one',
        ],
        updatedMemory: { ...updatedMemory, awaitingField: 'projectDescription' },
        leadMode: true,
      };
    }

    const nextQ = getNextLeadQuestion(updatedMemory);
    if (nextQ) {
      return {
        reply: `I'd be happy to prepare a custom quote for you (free design revisions & no mold fees). ${nextQ.reply}`,
        confidence: 0.94,
        intent: 'lead',
        quickReplies: nextQ.quickReplies,
        updatedMemory: { ...updatedMemory, awaitingField: nextQ.field },
        leadMode: true,
      };
    }
  }

  // Explore Products
  if (lower.includes('explore our products') || lower === 'products') {
    const names = PRODUCTS_KB.map((p) => p.name).join(', ');
    return {
      reply: `We craft a full lineup of custom products: ${names}.\n\nWhich product would you like to explore or customize?`,
      confidence: 0.95,
      intent: 'product',
      quickReplies: ['Custom Challenge Coins', 'Lapel Pins', 'Law Enforcement Badges', 'Medals'],
      ctas: [{ label: 'View Portfolio', to: '/custom-coin-portfolio/' }],
      updatedMemory,
    };
  }

  // Specific product inquiry
  for (const prod of PRODUCTS_KB) {
    const shortKey = prod.name.toLowerCase().replace('custom ', '');
    if (lower.includes(shortKey) || lower.includes(prod.id.replace('-', ' '))) {
      return {
        reply: `**${prod.name}**: ${prod.summary}\n• Common Uses: ${prod.uses}\n• Customization: ${prod.options}\n• Benefits: Free design changes, no mold fees, and fast production.`,
        confidence: 0.95,
        intent: 'product',
        quickReplies: ['Request a Quote', 'Custom Coin Pricing'],
        ctas: [{ label: 'Design & Request Quote', to: '/get-a-quote' }],
        updatedMemory: { ...updatedMemory, productType: prod.name },
      };
    }
  }

  // Production & Shipping
  if (
    lower.includes('production') ||
    lower.includes('shipping') ||
    lower.includes('how fast') ||
    lower.includes('turnaround') ||
    lower.includes('rush')
  ) {
    return {
      reply:
        'Production times vary by order size and complexity, and we are known for fast, reliable turnaround (rush orders are available—just share your deadline). We ship nationwide across all 50 U.S. states and APO/FPO addresses.',
      confidence: 0.94,
      intent: 'faq',
      quickReplies: ['Request a Quote', 'Design My Coin'],
      updatedMemory,
    };
  }

  // Bulk & Fundraising
  if (lower.includes('bulk') || lower.includes('fundrais')) {
    return {
      reply:
        'Yes! Custom challenge coins are one of the most effective fundraising tools available, and we offer competitive bulk pricing for departments, nonprofits, and event organizers—with zero mold fees.',
      confidence: 0.94,
      intent: 'faq',
      quickReplies: ['Request a Quote', 'Custom Coin Pricing'],
      updatedMemory,
    };
  }

  // Design Process / Mold Fees / Revisions
  if (
    lower.includes('mold') ||
    lower.includes('revision') ||
    lower.includes('free design') ||
    lower.includes('process') ||
    lower.includes('how it works')
  ) {
    return {
      reply: `Here is how our 4-step process works (with **unlimited free design changes** and **zero mold fees**):\n${BUSINESS_INFO.designProcess.join(
        '\n'
      )}`,
      confidence: 0.95,
      intent: 'faq',
      quickReplies: ['Design My Coin', 'Request a Quote'],
      ctas: [{ label: 'Start Designing', to: '/get-a-quote' }],
      updatedMemory,
    };
  }

  // Shop / Contact context queries
  if (lower.includes('shop') || currentPath.includes('/shop-challenge-coins')) {
    if (lower.includes('buy') || lower.includes('stock') || lower.includes('shop')) {
      return {
        reply:
          'In our Shop, you can purchase ready-to-ship commemorative challenge coins ($10.00–$22.00) or request a custom variation for your unit or fundraiser.',
        confidence: 0.9,
        intent: 'product',
        quickReplies: ['Custom Challenge Coins', 'Request a Quote'],
        ctas: [{ label: 'Visit Shop', to: '/shop-challenge-coins/' }],
        updatedMemory,
      };
    }
  }

  // Fallback Level 2: Unknown Question
  return {
    reply: `That's a great question. I don't have verified information about that right now, but our team can help you.\n• Email: ${BUSINESS_INFO.email}\n• Phone: ${BUSINESS_INFO.phoneDisplay}`,
    confidence: 0.35,
    intent: 'unknown',
    quickReplies: ['Explore Our Products', 'Request a Quote'],
    ctas: [
      { label: 'Contact Us', to: '/contact-frontline-coins-usa/' },
      { label: 'Request a Quote', to: '/get-a-quote' },
    ],
    updatedMemory,
  };
}

export async function sendChatMessage({ message, history, currentPath, memory, leadMode }) {
  const cleanMsg = sanitizeInput(message);
  if (!cleanMsg) {
    return {
      reply: 'Please enter a message so I can assist you.',
      confidence: 1,
      quickReplies: ['Explore Our Products', 'Request a Quote'],
      updatedMemory: memory,
    };
  }

  // If user is in structured lead collection, handle deterministically so no field is lost
  if (leadMode && memory.awaitingField) {
    return evaluateLocalKnowledgeBase(cleanMsg, currentPath, memory, leadMode);
  }

  try {
    const controller = new AbortController();
    const timer = setTimeout(() => controller.abort(), 7000);

    const res = await fetch('/api/chat', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      signal: controller.signal,
      body: JSON.stringify({
        message: cleanMsg,
        systemPrompt: buildSystemPrompt(currentPath, memory),
        history: history.slice(-8),
      }),
    });
    clearTimeout(timer);

    if (res.status === 503) {
      // Server key not configured — use verified local KB engine
      return evaluateLocalKnowledgeBase(cleanMsg, currentPath, memory, leadMode);
    }

    if (!res.ok) {
      throw new Error(`Chat API HTTP ${res.status}`);
    }

    const data = await res.json();
    const rawText = data?.candidates?.[0]?.content?.parts?.[0]?.text;
    if (!rawText) {
      return evaluateLocalKnowledgeBase(cleanMsg, currentPath, memory, leadMode);
    }

    const parsed = JSON.parse(rawText);
    const updatedMemory = extractEntitiesFromText(cleanMsg, {
      ...memory,
      ...(parsed.extractedLeadFields || {}),
    });

    // Fallback Level 1: Low Confidence
    if (typeof parsed.confidence === 'number' && parsed.confidence < 0.55) {
      return {
        reply:
          'I want to make sure you receive accurate information. Let me help you connect with our team for confirmation.',
        confidence: parsed.confidence,
        intent: 'low_confidence',
        quickReplies: ['Explore Our Products'],
        ctas: [
          { label: 'Request a Quote', to: '/get-a-quote' },
          { label: 'Contact Our Team', to: '/contact-frontline-coins-usa/' },
        ],
        updatedMemory,
      };
    }

    return {
      reply: parsed.reply,
      confidence: parsed.confidence ?? 0.9,
      intent: parsed.intent || 'general',
      quickReplies: Array.isArray(parsed.quickReplies) ? parsed.quickReplies : [],
      ctas: parsed.cta ? [parsed.cta] : [],
      updatedMemory,
    };
  } catch {
    // Fallback Level 4: Technical / API Failure — keep KB & quick actions working
    const localResult = evaluateLocalKnowledgeBase(cleanMsg, currentPath, memory, leadMode);
    if (localResult.intent === 'unknown') {
      return {
        reply: `Sorry, I'm temporarily unable to process your message with live AI. You can still reach our team directly at ${BUSINESS_INFO.email} or ${BUSINESS_INFO.phoneDisplay}, or use the quick actions below.`,
        confidence: 0.4,
        intent: 'api_error',
        quickReplies: ['Explore Our Products', 'Custom Coin Pricing', 'Design My Coin', 'Request a Quote'],
        ctas: [{ label: 'Contact Us', to: '/contact-frontline-coins-usa/' }],
        updatedMemory: localResult.updatedMemory,
      };
    }
    return localResult;
  }
}
