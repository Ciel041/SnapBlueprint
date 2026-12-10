import { ArrowUpRight, Briefcase, Camera, Code2, Globe, Mail, MessageCircle } from 'lucide-react';
import { useEffect, useState } from 'react';

const CONTACT_LINKS = [
  {
    id: 'github',
    label: 'GitHub',
    handle: 'github.com/Ciel041',
    href: 'https://github.com/Ciel041/SnapBlueprint',
    shortcut: 'A',
    icon: Code2,
  },
  {
    id: 'email',
    label: 'Email Me',
    handle: 'hello@snapblueprint.dev',
    href: 'mailto:hello@snapblueprint.dev',
    shortcut: 'B',
    icon: Mail,
  },
  {
    id: 'linkedin',
    label: 'LinkedIn',
    handle: 'Connect professionally',
    href: 'https://www.linkedin.com/',
    shortcut: 'C',
    icon: Briefcase,
  },
  {
    id: 'instagram',
    label: 'Instagram',
    handle: 'Design reels & updates',
    href: 'https://www.instagram.com/',
    shortcut: 'D',
    icon: Camera,
  },
  {
    id: 'discord',
    label: 'Discord',
    handle: 'Join the builder chat',
    href: 'https://discord.com/',
    shortcut: 'E',
    icon: MessageCircle,
  },
  {
    id: 'website',
    label: 'Portfolio',
    handle: 'More projects & links',
    href: 'https://github.com/Ciel041',
    shortcut: 'F',
    icon: Globe,
  },
];

/**
 * Last Page: Interactive Contact Deck with strong playful button hover effects,
 * live LCD status bar, and physical keyboard shortcuts (A-F).
 */
export default function MacropadFooterSection({ keyboardDisabled = false }) {
  const [statusMessage, setStatusMessage] = useState('READY // HOVER ANY CONTACT KEY OR PRESS A–F');
  const [activeKeyId, setActiveKeyId] = useState(null);

  useEffect(() => {
    const handleKeyDown = (event) => {
      if (keyboardDisabled || event.metaKey || event.ctrlKey || event.altKey) return;
      const tag = event.target?.tagName?.toLowerCase();
      if (tag === 'input' || tag === 'textarea' || tag === 'select' || event.target?.isContentEditable) {
        return;
      }

      const upper = event.key.toUpperCase();
      const match = CONTACT_LINKS.find((item) => item.shortcut === upper);
      if (!match) return;

      event.preventDefault();
      setActiveKeyId(match.id);
      setStatusMessage(`KEY [${match.shortcut}] // OPENING ${match.label.toUpperCase()}`);
      setTimeout(() => {
        setActiveKeyId(null);
        window.open(match.href, '_blank', 'noopener,noreferrer');
      }, 150);
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [keyboardDisabled]);

  return (
    <footer
      id="contacts"
      className="studio-section studio-section--cream tex-paper studio-macropad"
      aria-label="Contact Deck"
    >
      <div className="studio-macropad__inner">
        <div className="studio-macropad__bar">
          <div>
            <h2 className="studio-card-pixel-title" style={{ marginBottom: 4 }}>
              CONTACT DECK
            </h2>
            <p style={{ margin: 0, fontSize: '0.9rem', color: 'var(--text-secondary)' }}>
              Reach out, follow along, or collaborate — hover any contact button or press keys A–F.
            </p>
          </div>

          <div className="studio-lcd" role="status" aria-live="polite">
            <span className="studio-hud__sq" aria-hidden="true" />
            <span>{statusMessage}</span>
          </div>
        </div>

        <div className="contact-deck-grid">
          {CONTACT_LINKS.map((item) => {
            const Icon = item.icon;
            return (
              <a
                key={item.id}
                href={item.href}
                target={item.href.startsWith('mailto:') ? undefined : '_blank'}
                rel={item.href.startsWith('mailto:') ? undefined : 'noopener noreferrer'}
                className={`contact-deck-btn ${activeKeyId === item.id ? 'is-key-active' : ''}`}
                onMouseEnter={() => setStatusMessage(`CONTACT [${item.shortcut}] // ${item.handle.toUpperCase()}`)}
                onMouseLeave={() => setStatusMessage('READY // HOVER ANY CONTACT KEY OR PRESS A–F')}
              >
                <div className="contact-deck-btn__top">
                  <span className="contact-deck-btn__icon" aria-hidden="true">
                    <Icon size={20} strokeWidth={2.2} />
                  </span>
                  <span style={{ display: 'inline-flex', alignItems: 'center', gap: 6 }}>
                    <kbd className="playful-kbd-badge">{item.shortcut}</kbd>
                    <ArrowUpRight size={17} className="contact-deck-btn__arrow" />
                  </span>
                </div>
                <div>
                  <div className="contact-deck-btn__title">{item.label}</div>
                  <div className="contact-deck-btn__sub">{item.handle}</div>
                </div>
              </a>
            );
          })}
        </div>

        <div className="studio-macropad__keys-fallback" aria-label="Quick contact shortcuts">
          {CONTACT_LINKS.map((item) => (
            <a
              key={item.id}
              href={item.href}
              target={item.href.startsWith('mailto:') ? undefined : '_blank'}
              rel={item.href.startsWith('mailto:') ? undefined : 'noopener noreferrer'}
              className={`studio-pill-cta contact-deck-pill ${activeKeyId === item.id ? 'is-key-active' : ''}`}
              onMouseEnter={() => setStatusMessage(`OPENING ${item.label.toUpperCase()} (${item.handle})`)}
            >
              <kbd className="playful-kbd-badge">{item.shortcut}</kbd>
              <span>{item.label}</span>
              <ArrowUpRight size={14} />
            </a>
          ))}
        </div>
      </div>
    </footer>
  );
}
