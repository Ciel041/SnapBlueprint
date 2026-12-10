import { animate, motion, useMotionValue, useReducedMotion, useTransform } from 'framer-motion';
import { ArrowDown, ArrowLeft, ArrowRight, Code2, Info, RotateCcw, Sparkles, Upload } from 'lucide-react';
import { useRef, useState } from 'react';

const USER_CARDS = [
  {
    id: 'about',
    badge: 'ABOUT US',
    accent: '#FFD23F',
    accentText: '#18181B',
    title: 'Built for Hands-On Web Creators',
    summary:
      'SnapBlueprint is an interactive builder that turns screenshots and ideas into real HTML, CSS, and JavaScript you can learn from and ship.',
    moreInfo:
      'We designed SnapBlueprint so learners and makers never stare at a blank editor. Drop in any UI screenshot or open the workspace to inspect structure, colors, and live rendered output side by side—no setup friction, no bloated boilerplate.',
    ctaLabel: 'Start Working',
    ctaIcon: Code2,
    action: { type: 'workspace', id: 'link-in-bio' },
  },
  {
    id: 'snap-ai',
    badge: 'UPLOAD',
    accent: '#FF6B2C',
    accentText: '#FFFFFF',
    title: 'Snap Any Website Screenshot',
    summary:
      'Upload a screenshot of a layout you love and instantly turn it into a guided, editable blueprint with extracted colors and structure.',
    moreInfo:
      'Drag and drop a PNG or JPG screenshot (or test with a sample). SnapBlueprint detects sections, extracts your color palette, and generates ready-to-edit code steps right inside the live workspace.',
    ctaLabel: 'Upload Screenshot',
    ctaIcon: Upload,
    action: { type: 'snap' },
  },
  {
    id: 'workspace',
    badge: 'WORKSPACE',
    accent: '#2563EB',
    accentText: '#FFFFFF',
    title: 'Live Split-Screen Coding',
    summary:
      'Edit HTML, CSS, and JS in real time with an instant sandboxed preview and side-by-side reference comparison.',
    moreInfo:
      'Every keystroke renders immediately inside an isolated preview iframe so you can experiment freely, test responsive widths, and see exactly how each CSS rule changes your layout.',
    ctaLabel: 'Start Working',
    ctaIcon: Code2,
    action: { type: 'workspace', id: 'link-in-bio' },
  },
  {
    id: 'tokens',
    badge: 'PLAYFUL CRAFT',
    accent: '#10B981',
    accentText: '#FFFFFF',
    title: 'Interactive Learning, Zero Clutter',
    summary:
      'Switch light or dark mode, test live color moods, and practice real frontend craft at your own pace.',
    moreInfo:
      'Built for speed and joy: clean visual feedback, accessible keyboard controls, and zero lag so you stay focused on designing and building websites you are proud to share.',
    ctaLabel: 'Upload & Try Now',
    ctaIcon: Sparkles,
    action: { type: 'snap' },
  },
];

function SwipeableTopCard({ card, expanded, onToggleExpand, onSwipeAway, onTriggerAction }) {
  const reduceMotion = useReducedMotion();
  const x = useMotionValue(0);
  const rotate = useTransform(x, [-240, 0, 240], reduceMotion ? [0, 0, 0] : [-11, 0, 11]);
  const draggedRef = useRef(false);
  const CtaIcon = card.ctaIcon;

  const handleDragStart = () => {
    draggedRef.current = true;
  };

  const handleDragEnd = (_, info) => {
    const passedDistance = Math.abs(info.offset.x) > 105;
    const passedVelocity = Math.abs(info.velocity.x) > 450;

    if (passedDistance || passedVelocity) {
      const dir = info.offset.x < 0 || info.velocity.x < -450 ? -1 : 1;
      animate(x, dir * 540, {
        duration: reduceMotion ? 0.12 : 0.22,
        ease: [0.23, 1, 0.32, 1],
        onComplete: () => onSwipeAway(),
      });
    } else {
      animate(x, 0, {
        type: 'spring',
        stiffness: 380,
        damping: 26,
        velocity: info.velocity.x,
      });
    }

    setTimeout(() => {
      draggedRef.current = false;
    }, 60);
  };

  const handleCardTap = (event) => {
    if (draggedRef.current) return;
    if (event.target.closest('button, a')) return;
    onToggleExpand();
  };

  return (
    <motion.div
      className="swipe-card swipe-card--top"
      style={{ x, rotate }}
      drag="x"
      dragConstraints={{ left: -320, right: 320 }}
      dragElastic={0.2}
      dragMomentum={false}
      onDragStart={handleDragStart}
      onDragEnd={handleDragEnd}
      onClick={handleCardTap}
      role="article"
      aria-label={card.title}
    >
      <div className="swipe-card__header">
        <span
          className="swipe-card__badge"
          style={{ background: card.accent, color: card.accentText }}
        >
          {card.badge}
        </span>
        <span className="swipe-card__hint">SWIPE OR TAP</span>
      </div>

      <h3 className="swipe-card__title">{card.title}</h3>
      <p className="swipe-card__summary">{card.summary}</p>

      {expanded && (
        <div className="swipe-card__details">
          <p>{card.moreInfo}</p>
        </div>
      )}

      <div className="swipe-card__footer">
        <button
          type="button"
          className="studio-pill-cta studio-pill-cta--cobalt"
          onClick={() => onTriggerAction?.(card.action)}
        >
          <CtaIcon size={15} />
          <span>{card.ctaLabel}</span>
        </button>

        <button
          type="button"
          className="studio-pill-cta"
          onClick={onToggleExpand}
          aria-expanded={expanded}
        >
          <Info size={14} />
          <span>{expanded ? 'Less Info' : 'More Info'}</span>
        </button>
      </div>
    </motion.div>
  );
}

/**
 * Section 3 (Placed after Index): About Us + User-only Swipeable Card Stack.
 * Swipe left/right for next card, tap for more info / start working / upload.
 * Once all cards are finished, prompts the user to scroll down for Contacts.
 */
export default function MonolithCardsSection({ onTriggerAction }) {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [expanded, setExpanded] = useState(false);

  const remaining = USER_CARDS.slice(currentIndex);
  const allDone = remaining.length === 0;

  const advanceCard = () => {
    setExpanded(false);
    setCurrentIndex((prev) => Math.min(prev + 1, USER_CARDS.length));
  };

  const resetStack = () => {
    setExpanded(false);
    setCurrentIndex(0);
  };

  const scrollToContacts = () => {
    document.getElementById('contacts')?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section
      id="cards"
      className="studio-section studio-section--cobalt tex-blueprint studio-monoliths"
      aria-label="About SnapBlueprint and interactive card stack"
    >
      <div className="card-stack-layout">
        <div className="about-us-panel tex-card-paper">
          <span className="swipe-card__badge" style={{ background: 'var(--play-sunny)', color: '#18181B' }}>
            ABOUT SNAPBLUEPRINT
          </span>
          <h2 className="studio-card-pixel-title" style={{ marginTop: 12, marginBottom: 10 }}>
            LEARN BY BUILDING REAL UI
          </h2>
          <p className="studio-pixel-copy" style={{ marginBottom: 14 }}>
            SnapBlueprint helps learners and creators reverse-engineer websites visually. Upload a screenshot or jump into the live workspace to write real HTML, CSS, and JavaScript with instant preview.
          </p>
          <div className="about-us-stats">
            <div className="about-us-stat">
              <strong>100%</strong>
              <span>Live Browser Preview</span>
            </div>
            <div className="about-us-stat">
              <strong>AI Snap</strong>
              <span>Screenshot → Code</span>
            </div>
          </div>
        </div>

        <div className="card-stack-column">
          <div className="card-stack-status">
            <span>
              {allDone
                ? `ALL ${USER_CARDS.length} CARDS VIEWED`
                : `CARD ${currentIndex + 1} OF ${USER_CARDS.length} · SWIPE LEFT OR RIGHT`}
            </span>
            {!allDone && (
              <div style={{ display: 'inline-flex', gap: 8 }}>
                <button
                  type="button"
                  className="playful-reset-btn"
                  onClick={advanceCard}
                  aria-label="Next card"
                >
                  NEXT →
                </button>
              </div>
            )}
          </div>

          <div className="card-stack-stage">
            {allDone ? (
              <div className="swipe-card swipe-card--done" role="status" aria-live="polite">
                <span
                  className="swipe-card__badge"
                  style={{ background: 'var(--play-mint)', color: '#FFFFFF' }}
                >
                  ALL DONE
                </span>
                <h3 className="swipe-card__title">You've seen every card!</h3>
                <p className="swipe-card__summary">
                  Ready to connect, share feedback, or collaborate? Scroll down to the Contact Deck below.
                </p>
                <div className="swipe-card__footer">
                  <button
                    type="button"
                    className="studio-pill-cta studio-pill-cta--cobalt"
                    onClick={scrollToContacts}
                  >
                    <ArrowDown size={15} />
                    <span>Scroll Down for Contacts</span>
                  </button>
                  <button type="button" className="studio-pill-cta" onClick={resetStack}>
                    <RotateCcw size={14} />
                    <span>Replay Cards</span>
                  </button>
                </div>
              </div>
            ) : (
              <>
                {remaining
                  .slice(1, 3)
                  .reverse()
                  .map((card, i, arr) => {
                    const depth = arr.length - i;
                    return (
                      <div
                        key={card.id}
                        className="swipe-card swipe-card--under"
                        aria-hidden="true"
                        style={{
                          transform: `translateY(${depth * 12}px) scale(${1 - depth * 0.045})`,
                          opacity: 1 - depth * 0.16,
                          zIndex: 10 - depth,
                        }}
                      >
                        <div className="swipe-card__header">
                          <span
                            className="swipe-card__badge"
                            style={{ background: card.accent, color: card.accentText }}
                          >
                            {card.badge}
                          </span>
                        </div>
                        <h3 className="swipe-card__title">{card.title}</h3>
                      </div>
                    );
                  })}

                <SwipeableTopCard
                  key={remaining[0].id}
                  card={remaining[0]}
                  expanded={expanded}
                  onToggleExpand={() => setExpanded((prev) => !prev)}
                  onSwipeAway={advanceCard}
                  onTriggerAction={onTriggerAction}
                />
              </>
            )}
          </div>

          {!allDone && (
            <div className="card-stack-controls">
              <button type="button" className="studio-pill-cta" onClick={advanceCard}>
                <ArrowLeft size={14} />
                <span>Swipe Left</span>
              </button>
              <button type="button" className="studio-pill-cta" onClick={advanceCard}>
                <span>Swipe Right</span>
                <ArrowRight size={14} />
              </button>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
