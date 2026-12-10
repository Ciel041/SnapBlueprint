import { MOCK_SCREENSHOT_PLANS } from '../config/mockScreenshotPlans.js';

function formatTitleFromFile(fileName) {
  if (!fileName) return '';
  const base = String(fileName).replace(/\.[^.]+$/, '').replace(/[_-]+/g, ' ').trim();
  if (!base) return '';
  return base
    .split(/\s+/)
    .slice(0, 4)
    .map((word) => word.charAt(0).toUpperCase() + word.slice(1))
    .join(' ');
}

function slugify(value) {
  return String(value || 'snap-project')
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-|-$/g, '') || 'snap-project';
}

function buildFallbackProject({ sampleId, fileName, dataUrl }) {
  const isStoreGuess = /store|shop|product|ecom|cart/i.test(fileName || '');
  const fallbackKey = sampleId && MOCK_SCREENSHOT_PLANS[sampleId]
    ? sampleId
    : isStoreGuess
      ? 'sample-creator-store'
      : 'sample-saas-agency';

  const template = MOCK_SCREENSHOT_PLANS[fallbackKey];
  const customTitle = !sampleId && fileName ? formatTitleFromFile(fileName) : '';
  const projectTitle = customTitle ? `Screenshot AI: ${customTitle}` : template.projectTitle;
  const uid = `${template.slug}-${Date.now().toString(36)}`;

  return {
    ...template,
    id: `ai-${uid}`,
    slug: slugify(projectTitle),
    projectTitle,
    source: 'screenshot-ai',
    isDemoAI: true,
    referenceImage: dataUrl,
  };
}

/**
 * Analyze a compressed screenshot via /api/analyze-screenshot with Demo AI fallback.
 */
export async function analyzeScreenshot({ imageBase64, mimeType, dataUrl, fileName = '', sampleId = '' }) {
  if (!sampleId && imageBase64) {
    try {
      const response = await fetch('/api/analyze-screenshot', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ imageBase64, mimeType }),
      });

      if (response.ok) {
        const result = await response.json();
        if (!result?.fallback && result?.plan?.steps?.length) {
          const title = result.plan.projectTitle || 'Screenshot AI Blueprint';
          return {
            ...result.plan,
            id: `ai-${Date.now().toString(36)}`,
            slug: slugify(title),
            source: 'screenshot-ai',
            isDemoAI: false,
            referenceImage: dataUrl,
          };
        }
      }
    } catch {
      // Dev server has no /api proxy or API unreachable -> fall back cleanly
    }
  }

  await new Promise((resolve) => setTimeout(resolve, 650));
  return buildFallbackProject({ sampleId, fileName, dataUrl });
}
