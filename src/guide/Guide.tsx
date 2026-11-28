import React from 'react';
import './guide.css';
import { motion } from 'motion/react';
import { useStore } from '../state';
import { useDur, Btn, TextBtn } from '../components';
import type { Screen } from '../desktop/types';

/* A short tour of the parts that matter. Each step points at a real element;
   if that element is not on screen the card falls back to the centre instead
   of showing an arrow into nothing. */

type Step = {
  anchor?: string;
  title: string;
  body: string;
  screen?: Screen;
  place?: 'right' | 'left';
};

const STEPS: Step[] = [
  {
    anchor: 'dock-mula',
    title: 'Mula lives in the dock',
    body: 'Click the Mula icon to open it. It keeps watching Downloads, Desktop and Documents while it runs.'
  },
  {
    anchor: 'nav-home',
    screen: { name: 'home' },
    title: 'Home shows what changed',
    body: 'Every file Mula names and files shows up here, with the folder it went to.'
  },
  {
    anchor: 'nav-declutter',
    screen: { name: 'declutter' },
    title: 'Declutter asks, then files',
    body: 'This is Downloads. Mula reads where each file came from and offers a name. You decide, one file at a time.'
  },
  {
    anchor: 'review-card',
    screen: { name: 'declutter' },
    title: 'Read the context, then rename',
    body: 'The name field is yours. Type what you would call it, and the row updates before you approve.'
  },
  {
    anchor: 'approve',
    screen: { name: 'declutter' },
    title: 'Approve only what you agree with',
    body: 'Approving puts the file in the tray at the bottom. Not now leaves it in Downloads.'
  },
  {
    anchor: 'apply',
    screen: { name: 'declutter' },
    title: 'Move the approved ones',
    body: 'This moves only the files you approved into their folders in Documents.'
  },
  {
    anchor: 'nav-cleanup',
    screen: { name: 'cleanup' },
    title: 'Cleanup is for installers',
    body: 'Mula checks whether the app is already installed before it suggests anything. You always confirm.'
  },
  {
    anchor: 'dock-finder',
    title: 'Finder shows the real folders',
    body: 'Downloads holds the clutter. Documents holds the folders Mula files into.'
  },
  {
    anchor: 'nav-search',
    title: 'Search everything at once',
    body: 'Names, where a file came from, and what is inside it. Return shows the file in Finder.'
  },
  {
    title: 'That is the whole app',
    body: 'You can turn this tour off in Settings, or run it again from Help.'
  }
];

export function Guide({ onGo }: { onGo: (s: Screen) => void }) {
  const s = useStore();
  const step = s.guide.step;
  const active = step === null ? null : STEPS[step];
  const [rect, setRect] = React.useState<{ top: number; left: number; width: number; height: number } | null>(null);
  const d = useDur(200);

  const appReady = typeof document !== 'undefined' && !!document.querySelector('[data-guide="nav-home"]');
  const waitingForApp = step === 0 && !appReady;

  const goStep = (target: number) => {
    const nextStep = STEPS[target];
    if (nextStep?.screen && appReady) onGo(nextStep.screen);
    s.setGuideStep(target);
  };

  const next = () => {
    if (step === null || waitingForApp) return;
    if (step >= STEPS.length - 1) s.stopGuide();
    else goStep(step + 1);
  };

  React.useEffect(() => {
    if (step === null || !active) return;
    const measure = () => {
      const el = active.anchor ? document.querySelector<HTMLElement>(`[data-guide="${active.anchor}"]`) : null;
      if (el) {
        const r = el.getBoundingClientRect();
        setRect(prev =>
          prev && prev.top === r.top && prev.left === r.left && prev.width === r.width && prev.height === r.height
            ? prev
            : { top: r.top, left: r.left, width: r.width, height: r.height }
        );
      } else {
        setRect(prev => (prev === null ? prev : null));
      }
    };
    measure();
    const id = window.setInterval(measure, 180);
    window.addEventListener('resize', measure);
    return () => {
      window.clearInterval(id);
      window.removeEventListener('resize', measure);
    };
  }, [step, active]);

  React.useEffect(() => {
    if (step === null) return;
    const key = (e: KeyboardEvent) => {
      if (e.key === 'Escape') s.stopGuide();
      if (e.key === 'ArrowRight' || e.key === 'Enter') {
        e.preventDefault();
        next();
      }
    };
    window.addEventListener('keydown', key);
    return () => window.removeEventListener('keydown', key);
  });

  if (!active || step === null) return null;

  const pad = 6;
  const hole = rect
    ? { top: rect.top - pad, left: rect.left - pad, width: rect.width + pad * 2, height: rect.height + pad * 2 }
    : null;

  const vw = typeof window === 'undefined' ? 1440 : window.innerWidth;
  const vh = typeof window === 'undefined' ? 900 : window.innerHeight;
  const cardW = 322;

  let cardStyle: React.CSSProperties;
  let pointer: React.ReactNode = null;

  if (hole) {
    const below = hole.top + hole.height + 18;
    const spaceBelow = vh - below;
    const top = spaceBelow > 210 ? below : Math.max(18, hole.top - 210);
    const left = Math.min(Math.max(16, hole.left), Math.max(16, vw - cardW - 16));
    cardStyle = { top, left, width: cardW };
    pointer = (
      <span
        className="guide-pointer"
        style={{
          left: hole.left + 14,
          top: spaceBelow > 210 ? hole.top + hole.height - 2 : hole.top - 24
        }}
        aria-hidden="true"
      >
        <svg width="26" height="30" viewBox="0 0 26 30">
          <path d="M4 2 20 16l-7.4 1.2L16 25l-4 2-3.4-7.6L4 24z" fill="var(--surface)" stroke="var(--ink)" strokeWidth="1.6" strokeLinejoin="round" />
        </svg>
      </span>
    );
  } else {
    cardStyle = { top: '50%', left: '50%', width: cardW, transform: 'translate(-50%, -50%)' };
  }

  return (
    <div className="guide" role="region" aria-label="Guided tour">
      {hole ? (
        <>
          <span className="guide-scrim" style={{ top: 0, left: 0, right: 0, height: Math.max(0, hole.top) }} />
          <span className="guide-scrim" style={{ top: hole.top + hole.height, left: 0, right: 0, bottom: 0 }} />
          <span className="guide-scrim" style={{ top: hole.top, left: 0, width: Math.max(0, hole.left), height: hole.height }} />
          <span className="guide-scrim" style={{ top: hole.top, left: hole.left + hole.width, right: 0, height: hole.height }} />
          <span className="guide-hole" style={hole} />
        </>
      ) : (
        <span className="guide-scrim" style={{ inset: 0 }} />
      )}
      {pointer}

      <motion.div
        className="guide-card"
        style={cardStyle}
        initial={{ opacity: 0, y: 8 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: d, ease: [0.2, 0, 0, 1] }}
      >
        <span className="guide-count">{step + 1} of {STEPS.length}</span>
        <h3>{active.title}</h3>
        <p>{active.body}</p>
        <div className="guide-actions">
          <TextBtn onClick={s.stopGuide}>Skip the tour</TextBtn>
          <span className="guide-next">
            {step > 0 && <Btn onClick={() => goStep(step - 1)}>Back</Btn>}
            <Btn variant="primary" onClick={next} disabled={waitingForApp}>{step === STEPS.length - 1 ? 'Done' : 'Next'}</Btn>
          </span>
        </div>
      </motion.div>
    </div>
  );
}
