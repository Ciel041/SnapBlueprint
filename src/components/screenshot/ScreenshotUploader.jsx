import { AnimatePresence, motion } from 'framer-motion';
import { Loader2, Sparkles, Upload, X } from 'lucide-react';
import { useEffect, useRef, useState } from 'react';
import { SAMPLE_SCREENSHOTS } from '../../config/mockScreenshotPlans.js';
import { analyzeScreenshot } from '../../services/visionService.js';
import { compressImageToBase64, formatSizeKB } from '../../utils/imageCompressor.js';
import Badge from '../common/Badge.jsx';
import Button from '../common/Button.jsx';
import Card from '../common/Card.jsx';
import SectionDepthTransition from '../webgl/SectionDepthTransition.jsx';

/**
 * Modal uploader with canvas compression, drag-and-drop, and 1-click Sample Screenshots.
 */
export default function ScreenshotUploader({ isOpen, onClose, onProjectGenerated }) {
  const [dragging, setDragging] = useState(false);
  const [analyzing, setAnalyzing] = useState(false);
  const [error, setError] = useState('');
  const [compressed, setCompressed] = useState(null);
  const fileInputRef = useRef(null);

  useEffect(() => {
    if (!isOpen) return undefined;
    const onKey = (e) => { if (e.key === 'Escape' && !analyzing) onClose(); };
    document.addEventListener('keydown', onKey);
    return () => document.removeEventListener('keydown', onKey);
  }, [isOpen, analyzing, onClose]);

  const handleFile = async (file) => {
    if (!file) return;
    setError('');
    try {
      const result = await compressImageToBase64(file, 1024, 0.75);
      setCompressed({ ...result, fileName: file.name });
    } catch (err) {
      setError(err.message || 'Unable to process image.');
    }
  };

  const runAnalysis = async (payload) => {
    setError('');
    setAnalyzing(true);
    try {
      const project = await analyzeScreenshot(payload);
      setCompressed(null);
      onProjectGenerated(project);
    } catch (err) {
      setError(err.message || 'Analysis failed. Please try again.');
    } finally {
      setAnalyzing(false);
    }
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
          onClick={() => !analyzing && onClose()}
          style={{ position: 'fixed', inset: 0, zIndex: 60, backgroundColor: 'rgba(17, 18, 22, 0.48)', backdropFilter: 'blur(4px)', display: 'flex', alignItems: 'center', justifyContent: 'center', padding: 16 }}
        >
          <div
            onClick={(e) => e.stopPropagation()}
            style={{ width: '100%', maxWidth: 580, maxHeight: '90vh', overflowY: 'auto' }}
            role="dialog" aria-modal="true" aria-label="Snap a Website Screenshot Uploader"
          >
            <SectionDepthTransition>
              <Card padding="md" className="surface-glass-white">
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', gap: 12, marginBottom: 16 }}>
                <div>
                  <div style={{ display: 'flex', alignItems: 'center', gap: 8, flexWrap: 'wrap' }}>
                    <h2 style={{ margin: 0, fontSize: '1.125rem', fontWeight: 700 }}>Snap a Website</h2>
                    <Badge variant="accent" dot>Demo AI Mode</Badge>
                  </div>
                  <p style={{ margin: '4px 0 0', fontSize: '0.8125rem', color: 'var(--text-secondary)' }}>
                    Upload a screenshot (PNG, JPG, WEBP) or try a sample mockup to generate a 5-step blueprint.
                  </p>
                </div>
                <button type="button" onClick={() => !analyzing && onClose()} aria-label="Close modal"
                  style={{ border: '1px solid var(--border-subtle)', background: 'var(--bg-surface)', borderRadius: 8, width: 32, height: 32, display: 'inline-flex', alignItems: 'center', justifyContent: 'center', cursor: 'pointer', color: 'var(--text-secondary)' }}>
                  <X size={16} />
                </button>
              </div>

              <div
                onDragOver={(e) => { e.preventDefault(); setDragging(true); }}
                onDragLeave={() => setDragging(false)}
                onDrop={(e) => { e.preventDefault(); setDragging(false); handleFile(e.dataTransfer.files?.[0]); }}
                onClick={() => !analyzing && fileInputRef.current?.click()}
                style={{
                  border: `1.5px dashed ${dragging ? 'var(--accent-primary)' : 'var(--border-strong)'}`,
                  backgroundColor: dragging ? 'var(--accent-soft)' : 'var(--bg-canvas)',
                  borderRadius: 14, padding: 20, textAlign: 'center', cursor: analyzing ? 'wait' : 'pointer',
                }}
              >
                <input ref={fileInputRef} type="file" accept="image/png,image/jpeg,image/webp" style={{ display: 'none' }}
                  onChange={(e) => handleFile(e.target.files?.[0])} />
                <Upload size={22} style={{ color: 'var(--accent-primary)', marginBottom: 8 }} />
                <div style={{ fontWeight: 600, fontSize: '0.875rem' }}>Drag &amp; drop a screenshot, or click to browse</div>
                <div style={{ fontSize: '0.75rem', color: 'var(--text-muted)', marginTop: 4 }}>
                  Compressed automatically on canvas (max 1024px) before analysis
                </div>
              </div>

              {compressed && (
                <div style={{ marginTop: 14, padding: 12, borderRadius: 12, border: '1px solid var(--border-subtle)', display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: 12, flexWrap: 'wrap' }}>
                  <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
                    <img src={compressed.dataUrl} alt="Compressed preview" style={{ width: 56, height: 40, objectFit: 'cover', borderRadius: 6, border: '1px solid var(--border-subtle)' }} />
                    <div>
                      <div style={{ fontSize: '0.8125rem', fontWeight: 600 }}>{compressed.fileName}</div>
                      <Badge variant="done">{formatSizeKB(compressed.originalKB)} → {formatSizeKB(compressed.compressedKB)}</Badge>
                    </div>
                  </div>
                  <Button variant="primary" size="sm" disabled={analyzing} onClick={() => runAnalysis({ imageBase64: compressed.base64, mimeType: compressed.mimeType, dataUrl: compressed.dataUrl, fileName: compressed.fileName })}>
                    {analyzing ? <Loader2 size={14} /> : <Sparkles size={14} />}
                    <span>{analyzing ? 'Analyzing...' : 'Generate Blueprint'}</span>
                  </Button>
                </div>
              )}

              {error && <div className="sb-error-text" style={{ marginTop: 10 }} role="alert">{error}</div>}

              <div className="sb-divider">or try a sample screenshot</div>

              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(210px, 1fr))', gap: 10 }}>
                {SAMPLE_SCREENSHOTS.map((sample) => (
                  <button
                    key={sample.id} type="button" disabled={analyzing}
                    onClick={() => runAnalysis({ sampleId: sample.id, dataUrl: sample.dataUrl, fileName: sample.title })}
                    style={{ textAlign: 'left', padding: 10, borderRadius: 12, border: '1px solid var(--border-subtle)', background: 'var(--bg-surface)', cursor: analyzing ? 'wait' : 'pointer', display: 'flex', flexDirection: 'column', gap: 8 }}
                  >
                    <img src={sample.dataUrl} alt={sample.title} style={{ width: '100%', height: 86, objectFit: 'cover', borderRadius: 8, border: '1px solid var(--border-subtle)' }} />
                    <div style={{ fontWeight: 600, fontSize: '0.8125rem', color: 'var(--text-primary)' }}>{sample.title}</div>
                    <div style={{ fontSize: '0.72rem', color: 'var(--text-secondary)' }}>{sample.subtitle}</div>
                  </button>
                ))}
              </div>
              </Card>
            </SectionDepthTransition>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
