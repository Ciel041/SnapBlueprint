import { Monitor, RefreshCw, Smartphone, Tablet } from 'lucide-react';
import { useEffect, useState } from 'react';
import { buildSrcDoc } from '../../utils/iframeTemplate.js';
import Button from '../common/Button.jsx';
import Card from '../common/Card.jsx';
import ReferenceOverlay from '../screenshot/ReferenceOverlay.jsx';

const VIEWPORTS = [
  { id: 'desktop', label: 'Desktop', width: '100%', icon: Monitor },
  { id: 'tablet', label: 'Tablet', width: '768px', icon: Tablet },
  { id: 'mobile', label: 'Mobile', width: '375px', icon: Smartphone },
];

/**
 * Sandboxed live preview iframe with 250ms debounce, viewport toggles, and screenshot compare.
 */
export default function LivePreviewFrame({ code, referenceImage = '', className = '' }) {
  const [viewport, setViewport] = useState('desktop');
  const [refreshTick, setRefreshTick] = useState(0);
  const [srcDoc, setSrcDoc] = useState(() => buildSrcDoc(code));

  useEffect(() => {
    const timer = setTimeout(() => {
      setSrcDoc(buildSrcDoc(code));
    }, 250);
    return () => clearTimeout(timer);
  }, [code]);

  const activeWidth = VIEWPORTS.find((v) => v.id === viewport)?.width || '100%';

  const handleManualRefresh = () => {
    setSrcDoc(buildSrcDoc(code));
    setRefreshTick((prev) => prev + 1);
  };

  return (
    <Card padding="sm" className={`sb-pane ${className}`.trim()}>
      <div className="sb-pane-toolbar">
        <div className="sb-file-tabs" role="tablist" aria-label="Preview viewport size">
          {VIEWPORTS.map((vp) => {
            const Icon = vp.icon;
            const active = viewport === vp.id;
            return (
              <button
                key={vp.id}
                type="button"
                role="tab"
                aria-selected={active}
                className={`sb-file-tab ${active ? 'is-active' : ''}`}
                onClick={() => setViewport(vp.id)}
              >
                <Icon size={13} style={{ verticalAlign: '-2px', marginRight: 4 }} />
                {vp.label}
              </button>
            );
          })}
        </div>

        <Button variant="secondary" size="sm" onClick={handleManualRefresh} aria-label="Refresh live preview">
          <RefreshCw size={13} />
          <span>Refresh</span>
        </Button>
      </div>

      <ReferenceOverlay referenceImage={referenceImage} frameWidth={activeWidth}>
        <iframe
          key={refreshTick}
          className="sb-preview-iframe"
          sandbox="allow-scripts"
          title="Live Preview"
          srcDoc={srcDoc}
        />
      </ReferenceOverlay>
    </Card>
  );
}
