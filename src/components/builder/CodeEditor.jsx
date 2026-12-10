import { Check, Copy, Download, RotateCcw } from 'lucide-react';
import { useRef, useState } from 'react';
import { exportHtmlFile } from '../../utils/iframeTemplate.js';
import Button from '../common/Button.jsx';
import Card from '../common/Card.jsx';

const FILE_TABS = [
  { id: 'html', label: 'index.html' },
  { id: 'css', label: 'styles.css' },
  { id: 'js', label: 'script.js' },
];

/**
 * Tabbed HTML/CSS/JS editor with line-number gutter, reset, copy, and HTML export.
 */
export default function CodeEditor({ code = { html: '', css: '', js: '' }, onChange, onResetStep, slug, className = '' }) {
  const [activeTab, setActiveTab] = useState('html');
  const [copied, setCopied] = useState(false);
  const gutterRef = useRef(null);

  const activeValue = code[activeTab] ?? '';
  const lineCount = Math.max(1, activeValue.split('\n').length);

  const handleCopy = async () => {
    try {
      await navigator.clipboard?.writeText(activeValue);
    } catch {
      // Ignore clipboard denials gracefully
    }
    setCopied(true);
    setTimeout(() => setCopied(false), 1500);
  };

  const handleScroll = (event) => {
    if (gutterRef.current) {
      gutterRef.current.scrollTop = event.target.scrollTop;
    }
  };

  return (
    <Card padding="sm" className={`sb-pane ${className}`.trim()}>
      <div className="sb-pane-toolbar">
        <div className="sb-file-tabs" role="tablist" aria-label="Code files">
          {FILE_TABS.map((tab) => (
            <button
              key={tab.id}
              type="button"
              role="tab"
              aria-selected={activeTab === tab.id}
              className={`sb-file-tab ${activeTab === tab.id ? 'is-active' : ''}`}
              onClick={() => setActiveTab(tab.id)}
            >
              {tab.label}
            </button>
          ))}
        </div>

        <div className="sb-editor-actions">
          <Button variant="ghost" size="sm" onClick={onResetStep} title="Reset Step Code">
            <RotateCcw size={13} />
            <span>Reset Step Code</span>
          </Button>
          <Button variant="secondary" size="sm" onClick={handleCopy}>
            {copied ? <Check size={13} /> : <Copy size={13} />}
            <span>{copied ? 'Copied!' : 'Copy Code'}</span>
          </Button>
          <Button variant="primary" size="sm" onClick={() => exportHtmlFile(slug, code)}>
            <Download size={13} />
            <span>Export HTML</span>
          </Button>
        </div>
      </div>

      <div className="sb-editor-body">
        <div className="sb-editor-gutter" ref={gutterRef} aria-hidden="true">
          {Array.from({ length: lineCount }, (_, idx) => (
            <div key={idx + 1}>{idx + 1}</div>
          ))}
        </div>

        <textarea
          className="sb-editor-textarea"
          value={activeValue}
          spellCheck={false}
          aria-label={`Edit ${activeTab} code`}
          onScroll={handleScroll}
          onChange={(e) => onChange({ ...code, [activeTab]: e.target.value })}
        />
      </div>
    </Card>
  );
}
