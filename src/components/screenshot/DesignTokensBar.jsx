import { Sparkles } from 'lucide-react';
import { useState } from 'react';
import Badge from '../common/Badge.jsx';
import Card from '../common/Card.jsx';

/**
 * Compact workspace bar displaying extracted layout summary and copyable color swatches.
 */
export default function DesignTokensBar({ project }) {
  const [copiedHex, setCopiedHex] = useState('');
  if (!project) return null;

  const colors = project.designTokens?.colors || [];
  const summary = project.designTokens?.layoutSummary;

  const handleCopy = async (hex) => {
    try {
      await navigator.clipboard?.writeText(hex);
    } catch {
      // Ignore clipboard denials gracefully
    }
    setCopiedHex(hex);
    setTimeout(() => setCopiedHex((curr) => (curr === hex ? '' : curr)), 1400);
  };

  return (
    <Card padding="sm" style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', flexWrap: 'wrap', gap: 10 }}>
      <div style={{ display: 'flex', alignItems: 'center', gap: 8, flexWrap: 'wrap', minWidth: 0 }}>
        {project.isDemoAI && (
          <Badge variant="accent" dot>
            <Sparkles size={11} /> Demo AI Mode
          </Badge>
        )}
        {summary && (
          <span style={{ fontSize: '0.8125rem', color: 'var(--text-secondary)' }}>
            {summary}
          </span>
        )}
      </div>

      <div style={{ display: 'flex', alignItems: 'center', gap: 6, flexWrap: 'wrap' }}>
        {colors.map((hex) => (
          <button
            key={hex}
            type="button"
            className="sb-swatch-btn"
            onClick={() => handleCopy(hex)}
            title={`Copy ${hex}`}
          >
            <span className="sb-swatch-dot" style={{ width: 10, height: 10, backgroundColor: hex }} />
            <span>{copiedHex === hex ? 'Copied!' : hex}</span>
          </button>
        ))}
      </div>
    </Card>
  );
}
