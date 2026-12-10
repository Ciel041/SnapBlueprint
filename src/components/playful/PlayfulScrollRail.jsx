import { motion, useReducedMotion, useScroll, useSpring } from 'framer-motion';
import { useEffect, useState } from 'react';

const SECTIONS = [
  { id: 'hero', label: 'Hero' },
  { id: 'index', label: 'Index' },
  { id: 'cards', label: 'About & Cards' },
  { id: 'contacts', label: 'Contacts' },
];

/**
 * Playful right-edge drafting scroll rail for Hero -> Index -> Cards -> Contacts.
 */
export default function PlayfulScrollRail() {
  const reduceMotion = useReducedMotion();
  const { scrollYProgress } = useScroll();
  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 240,
    damping: 30,
    restDelta: 0.001,
  });
  const [activeId, setActiveId] = useState('hero');

  useEffect(() => {
    const targets = SECTIONS.map((s) => document.getElementById(s.id)).filter(Boolean);
    if (!targets.length) return undefined;

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio);
        if (visible[0]?.target?.id) {
          setActiveId(visible[0].target.id);
        }
      },
      { threshold: [0.25, 0.55] },
    );

    targets.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  const jumpTo = (id) => {
    const el = document.getElementById(id);
    if (el) el.scrollIntoView({ behavior: reduceMotion ? 'auto' : 'smooth' });
  };

  return (
    <nav className="playful-rail" aria-label="Section scroll ruler">
      <div className="playful-rail__track" aria-hidden="true">
        <motion.div
          className="playful-rail__fill"
          style={{ scaleY: reduceMotion ? scrollYProgress : smoothProgress }}
        />
      </div>

      <div className="playful-rail__pips">
        {SECTIONS.map((section) => {
          const isActive = activeId === section.id;
          return (
            <button
              key={section.id}
              type="button"
              className={`playful-rail__pip ${isActive ? 'is-active' : ''}`}
              onClick={() => jumpTo(section.id)}
              aria-label={`Jump to ${section.label}`}
              aria-current={isActive ? 'location' : undefined}
              title={section.label}
            >
              <span className="playful-rail__dot" />
              <span className="playful-rail__label">{section.label}</span>
            </button>
          );
        })}
      </div>
    </nav>
  );
}
