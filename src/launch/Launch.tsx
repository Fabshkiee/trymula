import React from 'react';
import './launch.css';
import { MulaMark } from '../brand/Logo';

/* Launch inside the app window: body settles in, the two loops ink in one
   after another, the tag presses in with a 3deg settle, then the wordmark
   rises behind a mask wipe. On exit, the paper backdrop gently reveals
   Onboarding while the purple field morphs pixel-for-pixel into .ob-mark. */

type Target = {
  top: number;
  left: number;
  width: number;
  height: number;
  markX: number;
  markY: number;
};

export function Launch({ onDone, reduced }: { onDone: () => void; reduced: boolean }) {
  const [leaving, setLeaving] = React.useState(false);
  const [target, setTarget] = React.useState<Target | null>(null);
  const rootRef = React.useRef<HTMLDivElement>(null);
  const markWrapRef = React.useRef<HTMLDivElement>(null);

  React.useEffect(() => {
    if (reduced) {
      const t = window.setTimeout(onDone, 380);
      return () => window.clearTimeout(t);
    }
    const t1 = window.setTimeout(() => {
      const box = rootRef.current?.getBoundingClientRect();
      const wrap = markWrapRef.current?.getBoundingClientRect();
      const mark = document.querySelector<HTMLElement>('.ob-mark');
      if (box && wrap && mark && box.width > 0 && box.height > 0) {
        const mr = mark.getBoundingClientRect();
        const mcx = mr.left + mr.width / 2;
        const mcy = mr.top + mr.height / 2;
        setTarget({
          top: mr.top - box.top,
          left: mr.left - box.left,
          width: mr.width,
          height: mr.height,
          markX: mcx - (wrap.left + wrap.width / 2),
          markY: mcy - (wrap.top + wrap.height / 2) - 2.8
        });
      }
      setLeaving(true);
    }, 2050);
    const t2 = window.setTimeout(onDone, 2680);
    return () => {
      window.clearTimeout(t1);
      window.clearTimeout(t2);
    };
  }, [onDone, reduced]);

  React.useEffect(() => {
    const skip = () => onDone();
    window.addEventListener('keydown', skip);
    return () => window.removeEventListener('keydown', skip);
  }, [onDone]);

  const fieldStyle = leaving && target
    ? ({
        top: target.top,
        left: target.left,
        width: target.width,
        height: target.height,
        borderRadius: 13
      } as React.CSSProperties)
    : undefined;

  const markStyle = leaving && target
    ? ({
        transform: `translate(${target.markX}px, ${target.markY}px) scale(0.273)`
      } as React.CSSProperties)
    : undefined;

  return (
    <div
      ref={rootRef}
      className={`launch${leaving ? ' leaving' : ''}${reduced ? ' launch-quiet' : ''}`}
      onClick={onDone}
    >
      <div className="launch-backdrop" aria-hidden="true" />
      <div className="launch-field" style={fieldStyle} aria-hidden="true">
        <img src="/assets/app-icon.svg" alt="" className="launch-final-icon" />
      </div>
      <div className="launch-paper" aria-hidden="true" />
      <div className="launch-decor" aria-hidden="true">
        <span className="launch-ring r1" />
        <span className="launch-ring r2" />
        <span className="launch-card c1" />
        <span className="launch-card c2" />
        <span className="launch-card c3" />
      </div>
      <div className="launch-stage">
        <div ref={markWrapRef} className="launch-mark-wrap" style={markStyle}>
          <MulaMark drawn />
        </div>
        <div className="launch-word">
          <div className="launch-word-mask">
            <h1>Mula</h1>
          </div>
          <span className="launch-rule" aria-hidden="true" />
          <p>A quiet place for what you saved.</p>
        </div>
      </div>
      {!reduced && <span className="launch-skip">Click to skip</span>}
    </div>
  );
}
