const PROMPT = `Analyze this website UI screenshot and return STRICT COMPACT JSON matching:
{"projectTitle":"","difficulty":"Intermediate","description":"","detectedType":"","designTokens":{"colors":["#F8FAFC","#FFFFFF","#2563EB","#0F172A"],"layoutSummary":""},"steps":[{"id":"step-1","title":"","category":"HTML","goal":"","checklist":["",""],"starterCode":{"html":"","css":"","js":""},"hint":""}]}
Include exactly 5 progressive steps in order: HTML, CSS, JS, Responsive, Deploy. Keep starterCode concise, runnable, and minimal.`;

function parseJsonResponse(rawText) {
  const cleaned = String(rawText || '')
    .replace(/^```(?:json)?\s*/i, '')
    .replace(/\s*```$/i, '')
    .trim();
  return JSON.parse(cleaned);
}

async function callGemini({ apiKey, imageBase64, mimeType }) {
  const url = `https://generativelanguage.googleapis.com/v1beta/models/gemini-2.0-flash:generateContent?key=${encodeURIComponent(apiKey)}`;
  const response = await fetch(url, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({
      contents: [
        {
          parts: [
            { text: PROMPT },
            { inline_data: { mime_type: mimeType, data: imageBase64 } },
          ],
        },
      ],
      generationConfig: { responseMimeType: 'application/json', temperature: 0.2 },
    }),
  });
  if (!response.ok) throw new Error(`Gemini HTTP ${response.status}`);
  const payload = await response.json();
  const text = payload?.candidates?.[0]?.content?.parts?.[0]?.text;
  return parseJsonResponse(text);
}

async function callOpenAI({ apiKey, imageBase64, mimeType }) {
  const response = await fetch('https://api.openai.com/v1/chat/completions', {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      Authorization: `Bearer ${apiKey}`,
    },
    body: JSON.stringify({
      model: 'gpt-4o-mini',
      response_format: { type: 'json_object' },
      messages: [
        {
          role: 'user',
          content: [
            { type: 'text', text: PROMPT },
            { type: 'image_url', image_url: { url: `data:${mimeType};base64,${imageBase64}` } },
          ],
        },
      ],
    }),
  });
  if (!response.ok) throw new Error(`OpenAI HTTP ${response.status}`);
  const payload = await response.json();
  return parseJsonResponse(payload?.choices?.[0]?.message?.content);
}

/**
 * Serverless Vision AI endpoint with graceful HTTP 200 Demo AI fallback.
 */
export default async function handler(req, res) {
  if (req.method !== 'POST') {
    return res.status(405).json({ error: 'Method not allowed' });
  }

  const { imageBase64, mimeType = 'image/jpeg' } = req.body || {};
  if (!imageBase64) {
    return res.status(400).json({ error: 'Missing imageBase64 payload' });
  }

  const env = typeof process !== 'undefined' && process.env ? process.env : {};
  const apiKey = env.VISION_API_KEY;
  if (!apiKey) {
    return res.status(200).json({ mode: 'demo', fallback: true });
  }

  try {
    const provider = String(env.VISION_PROVIDER || 'gemini').toLowerCase();
    const plan =
      provider === 'openai'
        ? await callOpenAI({ apiKey, imageBase64, mimeType })
        : await callGemini({ apiKey, imageBase64, mimeType });

    if (!plan || !Array.isArray(plan.steps) || plan.steps.length === 0) {
      return res.status(200).json({ mode: 'demo', fallback: true });
    }
    return res.status(200).json({ mode: 'live', fallback: false, plan });
  } catch {
    return res.status(200).json({ mode: 'demo', fallback: true });
  }
}
