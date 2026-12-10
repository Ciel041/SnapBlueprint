import { motion, useReducedMotion } from 'framer-motion';
import { useEffect, useRef, useState } from 'react';
import MagneticButton from '../playful/MagneticButton.jsx';

const STAMP_WORDS = ['POP!', 'SNAP!', 'BUILD!', 'NICE!', '+1 XP', 'PLAY!'];
const THEME_MOODS = [
  { name: 'SKY', hex: '#2563EB', dark: '#1D4ED8' },
  { name: 'TANGERINE', hex: '#FF6B2C', dark: '#EA580C' },
  { name: 'MINT', hex: '#10B981', dark: '#059669' },
  { name: 'LILAC', hex: '#8B5CF6', dark: '#7C3AED' },
];
const DRAGGABLE_CHIPS = [
  { id: 'drag', label: 'DRAG ME!', className: 'playful-chip playful-chip--sunny playful-chip--tl' },
  { id: 'snap', label: 'SNAP → CODE', className: 'playful-chip playful-chip--cobalt playful-chip--tr' },
  { id: 'iframe', label: 'LIVE PREVIEW', className: 'playful-chip playful-chip--tangerine playful-chip--mr' },
  { id: 'swipe', label: 'SWIPE CARDS ↓', className: 'playful-chip playful-chip--mint playful-chip--ml' },
];

/**
 * Section 1: Zero-WebGL Chapter 2 Playful Design Hero.
 */
export default function HeroBlueprintSection({
  toyResetCount = 0,
  onResetToys,
  onDemoUser,
  onOpenAdmin,
}) {
  const reduceMotion = useReducedMotion();
  const sectionRef = useRef(null);
  const crosshairRef = useRef(null);
  const coordRef = useRef(null);
  const rectRef = useRef(null);
  const rafRef = useRef(0);
  const stampIndexRef = useRef(0);

  const [stamps, setStamps] = useState([]);
  const [activeMood, setActiveMood] = useState('#2563EB');
  const [moodNotice, setMoodNotice] = useState(null);

  useEffect(() => {
    const updateRect = () => {
      if (sectionRef.current) rectRef.current = sectionRef.current.getBoundingClientRect();
    };
    updateRect();
    window.addEventListener('resize', updateRect, { passive: true });
    return () => {
      window.removeEventListener('resize', updateRect);
      if (rafRef.current) cancelAnimationFrame(rafRef.current);
    };
  }, []);

  const handleMouseEnter = () => {
    if (sectionRef.current) rectRef.current = sectionRef.current.getBoundingClientRect();
  };

  const handleMouseMove = (event) => {
    const rect = rectRef.current;
    if (!rect || !crosshairRef.current) return;
    const x = Math.round(event.clientX - rect.left);
    const y = Math.round(event.clientY - rect.top);
    if (rafRef.current) cancelAnimationFrame(rafRef.current);
    rafRef.current = requestAnimationFrame(() => {
      if (!crosshairRef.current) return;
      crosshairRef.current.style.opacity = '1';
      crosshairRef.current.style.transform = `translate3d(${x + 12}px, ${y + 12}px, 0)`;
      if (coordRef.current) coordRef.current.textContent = `+ ${x}, ${y}`;
    });
  };

  const handleMouseLeave = () => {
    if (rafRef.current) cancelAnimationFrame(rafRef.current);
    if (crosshairRef.current) crosshairRef.current.style.opacity = '0';
  };

  const handleSectionClick = (event) => {
    if (reduceMotion) return;
    if (event.target.closest('button, a, .playful-chip, .studio-hero__editorial, .studio-palette-bar')) {
      return;
    }
    const rect = sectionRef.current?.getBoundingClientRect();
    if (!rect) return;
    const id = Date.now() + Math.random();
    const label = STAMP_WORDS[stampIndexRef.current % STAMP_WORDS.length];
    stampIndexRef.current += 1;
    const x = event.clientX - rect.left;
    const y = event.clientY - rect.top;

    setStamps((prev) => [...prev.slice(-5), { id, x, y, label }]);
    setTimeout(() => {
      setStamps((prev) => prev.filter((item) => item.id !== id));
    }, 760);
  };

  const handlePickMood = (mood) => {
    document.documentElement.style.setProperty('--c-cobalt', mood.hex);
    document.documentElement.style.setProperty('--c-cobalt-dark', mood.dark);
    document.documentElement.style.setProperty('--accent-primary', mood.hex);
    document.documentElement.style.setProperty('--accent-hover', mood.dark);
    setActiveMood(mood.hex);
    setMoodNotice(mood.hex);
    setTimeout(() => {
      setMoodNotice((prev) => (prev === mood.hex ? null : prev));
    }, 1100);
  };

  return (
    <section
      id="hero"
      ref={sectionRef}
      className="studio-section studio-section--cream tex-paper studio-hero"
      onMouseEnter={handleMouseEnter}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      onClick={handleSectionClick}
      aria-label="SnapBlueprint Playful Hero"
    >
      <div ref={crosshairRef} className="studio-hero__crosshair" style={{ opacity: 0 }} aria-hidden="true">
        <span ref={coordRef}>+ 0, 0</span>
      </div>

      {stamps.map((stamp) => (
        <span
          key={stamp.id}
          className="playful-stamp"
          style={{ left: stamp.x, top: stamp.y }}
          aria-hidden="true"
        >
          {stamp.label}
        </span>
      ))}

      <div className="playful-toys-layer" aria-label="Draggable playful stickers">
        {DRAGGABLE_CHIPS.map((chip) => (
          <motion.div
            key={`${chip.id}-${toyResetCount}`}
            className={chip.className}
            drag
            dragConstraints={sectionRef}
            dragElastic={0.22}
            dragTransition={reduceMotion ? { bounceStiffness: 500, bounceDamping: 40 } : { bounceStiffness: 260, bounceDamping: 18 }}
            whileDrag={reduceMotion ? undefined : { scale: 1.06 }}
            title="Grab and fling anywhere on the page"
          >
            <span className="playful-chip__grip" aria-hidden="true" />
            <span>{chip.label}</span>
          </motion.div>
        ))}
      </div>

      <div className="studio-hero__poster-wrap studio-enter">
        <h1 className="studio-hero__poster">
          SNAP. PLAY.{' '}
          <span className="studio-hero__poster-accent">BUILD.</span>
        </h1>
      </div>

      <div className="studio-hero__bottom">
        <div className="studio-hero__editorial tex-card-paper studio-enter studio-enter--d1">
          <p className="studio-pixel-copy">
            Turn any screenshot into a live website inside a split-screen workspace. Drag the stickers, click anywhere to stamp, or scroll down to explore.
          </p>
          <div className="studio-rule" />
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: 10 }}>
            <MagneticButton className="studio-pill-cta studio-pill-cta--cobalt" onClick={onDemoUser}>
              TRY DEMO LEARNER
            </MagneticButton>
            <MagneticButton className="studio-pill-cta studio-pill-cta--ink" onClick={onOpenAdmin}>
              ADMIN LOGIN
            </MagneticButton>
          </div>
          <div className="playful-hint-bar">
            <span>DRAG STICKERS · CLICK GRID TO STAMP</span>
            <button type="button" className="playful-reset-btn" onClick={onResetToys}>
              RESET STICKERS
            </button>
          </div>
        </div>

        <div className="studio-palette-bar studio-enter studio-enter--d2" aria-label="Interactive live theme mood switcher">
          {THEME_MOODS.map((mood) => {
            const isSelected = activeMood === mood.hex;
            return (
              <button
                key={mood.hex}
                type="button"
                className={`studio-palette-chip studio-palette-chip--interactive ${isSelected ? 'is-mood-active' : ''}`}
                onClick={() => handlePickMood(mood)}
                aria-pressed={isSelected}
                title={`Switch live accent to ${mood.name}`}
              >
                {moodNotice === mood.hex && (
                  <span className="playful-copy-pill">THEME: {mood.name}</span>
                )}
                <span className="studio-palette-swatch" style={{ background: mood.hex }} />
                {mood.name}
              </button>
            );
          })}
        </div>
      </div>
    </section>
  );
}
