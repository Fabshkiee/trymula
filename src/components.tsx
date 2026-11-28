import React from 'react';
import { motion } from 'motion/react';
import { iconPaths } from './icons';
import { DESTINATION_OPTIONS, fileKind, sourceColors, type Entry, type SourceKey } from './data/files';
import { Icon } from './app/icons';

export const MotionContext = React.createContext(false);

export function useDur(ms: number) {
  const reduced = React.useContext(MotionContext);
  return reduced ? 0 : ms / 1000;
}

/* ------------------------------------------------------------------ icons */

export function SourceGlyph({ source, size = 11 }: { source: SourceKey; size?: number }) {
  if (source === 'unknown') return null;
  const d = iconPaths[source] ?? iconPaths[source === 'chrome' ? 'googlechrome' : source];
  if (!d) return null;
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" aria-hidden="true" style={{ color: sourceColors[source] }}>
      <path d={d} fill="currentColor" />
    </svg>
  );
}

export function SourceTile({ source, size = 18 }: { source: SourceKey; size?: number }) {
  if (source === 'unknown') {
    return <span className="source-hollow" style={{ width: size, height: size }} aria-hidden="true" />;
  }
  return (
    <span className="source-tile tile-material" style={{ width: size, height: size }} aria-hidden="true">
      <SourceGlyph source={source} size={Math.round(size * 0.62)} />
    </span>
  );
}

/* Shared file glyph with per-kind artwork: zipper for zip, disc for dmg,
   grid for sheets, mountain for images, waveform for audio, brackets for code,
   and lines for documents. */
export function FileGlyph({ name, size = 20 }: { name: string; size?: number }) {
  const kind = fileKind(name);
  return (
    <span className={`fx-glyph tone-${kind.tone}`} style={{ width: size, height: Math.round(size * 1.18) }} aria-hidden="true">
      <svg viewBox="0 0 22 26">
        <path d="M2 1.5h11l7 7v16H2z" fill="var(--surface)" stroke="currentColor" strokeOpacity="0.55" strokeWidth="1.2" strokeLinejoin="round" />
        <path d="M13 1.5v7h7" fill="none" stroke="currentColor" strokeOpacity="0.45" strokeWidth="1.2" strokeLinejoin="round" />
        {kind.tone === 'archive' && (
          <g stroke="currentColor" strokeWidth="1.2" strokeLinecap="round">
            <path d="M9.5 6.5h2M10.5 9h2M9.5 11.5h2M10.5 14h2" />
            <rect x="9" y="16" width="4" height="4" rx="1" fill="none" />
          </g>
        )}
        {kind.tone === 'disk' && (
          <g fill="none" stroke="currentColor" strokeWidth="1.2">
            <circle cx="11" cy="15.5" r="5" />
            <circle cx="11" cy="15.5" r="1.5" />
          </g>
        )}
        {kind.tone === 'sheet' && (
          <g fill="none" stroke="currentColor" strokeWidth="1.1">
            <rect x="6" y="11" width="10" height="8.5" rx="1" />
            <path d="M6 14h10M6 16.8h10M10.5 11v8.5" />
          </g>
        )}
        {kind.tone === 'image' && (
          <g fill="none" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round" strokeLinejoin="round">
            <circle cx="8" cy="12" r="1.2" fill="currentColor" stroke="none" />
            <path d="m5.5 19.5 3.6-4 2.5 2.4 2.2-2.6 2.7 4.2z" />
          </g>
        )}
        {kind.tone === 'audio' && (
          <path d="M6.5 15.5v-2M9 17.5v-6M11.5 19v-9M14 17v-5M16.5 15.5v-2" fill="none" stroke="currentColor" strokeWidth="1.3" strokeLinecap="round" />
        )}
        {kind.tone === 'code' && (
          <path d="m9 12.5-3 3 3 3M13 12.5l3 3-3 3" fill="none" stroke="currentColor" strokeWidth="1.3" strokeLinecap="round" strokeLinejoin="round" />
        )}
        {kind.tone === 'doc' && (
          <path d="M6 12.5h10M6 15.5h10M6 18.5h6.5" fill="none" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round" />
        )}
      </svg>
    </span>
  );
}

/* ---------------------------------------------------------------- controls */

type BtnProps = {
  children: React.ReactNode;
  variant?: 'primary' | 'secondary' | 'destructive' | 'ghost';
  onClick?: () => void;
  disabled?: boolean;
  wide?: boolean;
  guide?: string;
  type?: 'button' | 'submit';
};

export function Btn({ children, variant = 'secondary', onClick, disabled, wide, guide, type = 'button' }: BtnProps) {
  return (
    <button
      type={type}
      data-guide={guide}
      className={`btn btn-${variant} focus-material${wide ? ' btn-wide' : ''}`}
      onClick={onClick}
      disabled={disabled}
    >
      {children}
    </button>
  );
}

export function TextBtn({ children, onClick, strong }: { children: React.ReactNode; onClick?: () => void; strong?: boolean }) {
  return (
    <button type="button" className={`text-btn focus-material${strong ? ' strong' : ''}`} onClick={onClick}>
      {children}
    </button>
  );
}

export function KeyHint({ children }: { children: React.ReactNode }) {
  return <span className="keyhint">{children}</span>;
}

/* ------------------------------------------------------------------ pieces */

export function StatTile({ label, value, note, tone = 'plain' }: { label: string; value: string | number; note?: string; tone?: 'plain' | 'brand' | 'waiting' }) {
  return (
    <div className={`stat-tile stat-${tone}`}>
      <span className="stat-value">{value}</span>
      <span className="stat-label">{label}</span>
      {note && <span className="stat-note">{note}</span>}
    </div>
  );
}

export function FolderChip({ path, tone = 'plain' }: { path: string; tone?: 'plain' | 'brand' }) {
  const parts = path.split('/');
  const name = parts[parts.length - 1];
  return (
    <span className={`folder-chip${tone === 'brand' ? ' on' : ''}`} title={path}>
      <Icon name="folder" size={12} />
      <span>{name}</span>
    </span>
  );
}

export function SectionHead({ title, note, action }: { title: string; note?: string; action?: React.ReactNode }) {
  return (
    <div className="section-head">
      <h2>{title}</h2>
      {note && <span className="section-note">{note}</span>}
      {action && <span className="section-action">{action}</span>}
    </div>
  );
}

export function ProvenanceBar({ withOrigin, total }: { withOrigin: number; total: number }) {
  const ratio = total > 0 ? Math.min(1, withOrigin / total) : 0;
  return (
    <div className="provenance">
      <div className="provenance-top">
        <span className="provenance-label">
          {withOrigin > 0 ? `${withOrigin} of ${total} files know where they came from` : 'Mula has not read your folders yet'}
        </span>
        <span className="provenance-legend">
          <i className="dot dot-brand" />from an origin
          <i className="dot dot-rest" />still unnamed
        </span>
      </div>
      <div className="provenance-rail" aria-hidden="true">
        <i style={{ width: `${Math.round(ratio * 100)}%` }} />
      </div>
    </div>
  );
}

export function TicketArt({ tone = 'waiting' }: { tone?: 'waiting' | 'clear' }) {
  return (
    <svg className={`ticket-art tone-${tone}`} width="120" height="76" viewBox="0 0 120 76" aria-hidden="true">
      <rect x="4" y="8" width="112" height="60" rx="9" fill="var(--tile-white)" stroke="var(--paper-edge)" />
      <path d="M80 8V68" stroke="var(--paper-edge)" strokeDasharray="3 4" />
      <path d="M80 30h-8a6 6 0 0 0 0 12h8" fill="var(--tile-white)" stroke="var(--paper-edge)" />
      {tone === 'clear' ? (
        <path d="m28 38 7 7 14-16" fill="none" stroke="var(--verified)" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" />
      ) : (
        <>
          <path d="M24 30h34M24 38h26M24 46h20" stroke="var(--hairline)" strokeWidth="2" strokeLinecap="round" />
          <circle cx="97" cy="38" r="7" fill="none" stroke="var(--brand-300)" strokeDasharray="3 3" />
        </>
      )}
    </svg>
  );
}

export function EmptyCard({
  title, body, tone = 'waiting', children
}: {
  title: string; body: string; tone?: 'waiting' | 'clear'; children?: React.ReactNode;
}) {
  return (
    <div className={`empty-card${tone === 'clear' ? ' clear' : ''}`}>
      <TicketArt tone={tone} />
      <div className="empty-copy">
        <strong>{title}</strong>
        <span>{body}</span>
        {children && <div className="empty-actions">{children}</div>}
      </div>
    </div>
  );
}

/* The big empty state: one scene, centred, with room to breathe. */
export function EmptyState({
  kicker, title, body, children
}: {
  kicker: string; title: string; body: string; children?: React.ReactNode;
}) {
  return (
    <div className="empty-scene">
      <span className="empty-grid" aria-hidden="true" />
      <svg className="empty-art" width="188" height="142" viewBox="0 0 200 150" aria-hidden="true">
        <path
          d="M86 20c-34 0-34 48 14 48s48-48 14-48"
          fill="none"
          stroke="var(--brand-200)"
          strokeWidth="3.2"
          strokeLinecap="round"
        />
        <g transform="rotate(-4 100 84)">
          <rect x="32" y="48" width="138" height="80" rx="10" fill="var(--surface)" stroke="var(--paper-edge)" />
          <path d="M128 48v80" stroke="var(--paper-edge)" strokeDasharray="3 4" />
          <path d="M128 72h-8a7 7 0 0 0 0 14h8" fill="var(--surface)" stroke="var(--paper-edge)" />
          <path d="M46 70h44M46 82h34M46 94h28" stroke="var(--hairline)" strokeWidth="2" strokeLinecap="round" />
          <circle cx="155" cy="88" r="12" fill="none" stroke="var(--brand-300)" strokeDasharray="3 3" />
        </g>
        <circle cx="100" cy="20" r="3.2" fill="var(--brand-400)" />
      </svg>
      <span className="empty-kicker mono">{kicker}</span>
      <h2 className="empty-title">{title}</h2>
      <p className="empty-body">{body}</p>
      {children && <div className="empty-actions">{children}</div>}
    </div>
  );
}

export function Tick({ size = 11 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 16 16" fill="none" aria-hidden="true">
      <path d="M3.2 8.4 6.4 11.6 12.8 4.4" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

/* A small "why" beside a decision. The popover explains the rule behind it. */
export function Why({ title, lines }: { title: string; lines: [string, string][] }) {
  const [open, setOpen] = React.useState(false);
  const root = React.useRef<HTMLSpanElement>(null);

  React.useEffect(() => {
    if (!open) return;
    const away = (e: PointerEvent) => {
      if (!root.current?.contains(e.target as Node)) setOpen(false);
    };
    const esc = (e: KeyboardEvent) => e.key === 'Escape' && setOpen(false);
    window.addEventListener('pointerdown', away);
    window.addEventListener('keydown', esc);
    return () => {
      window.removeEventListener('pointerdown', away);
      window.removeEventListener('keydown', esc);
    };
  }, [open]);

  return (
    <span className="why" ref={root}>
      <button
        type="button"
        className="why-btn focus-material"
        aria-expanded={open}
        onClick={e => { e.stopPropagation(); setOpen(v => !v); }}
      >
        Why
      </button>
      {open && (
        <span className="why-pop popover-material" role="dialog" aria-label={title} onClick={e => e.stopPropagation()}>
          <strong>{title}</strong>
          {lines.map(([label, value]) => (
            <span className="why-line" key={label}>
              <span>{label}</span>
              <span>{value}</span>
            </span>
          ))}
        </span>
      )}
    </span>
  );
}

/* ------------------------------------------------------------------ picker */

function shortPath(path: string) {
  const parts = path.split('/');
  return parts.length > 1 ? parts[parts.length - 1] : path;
}

export function FolderPicker({ value, onChange, label }: { value: string; onChange: (p: string) => void; label?: string }) {
  const [open, setOpen] = React.useState(false);
  const [up, setUp] = React.useState(false);
  const root = React.useRef<HTMLDivElement>(null);

  React.useEffect(() => {
    if (!open) return;
    const away = (e: PointerEvent) => {
      if (!root.current?.contains(e.target as Node)) setOpen(false);
    };
    const esc = (e: KeyboardEvent) => e.key === 'Escape' && setOpen(false);
    window.addEventListener('pointerdown', away);
    window.addEventListener('keydown', esc);
    return () => {
      window.removeEventListener('pointerdown', away);
      window.removeEventListener('keydown', esc);
    };
  }, [open]);

  const toggle = () => {
    if (!open && root.current) {
      const r = root.current.getBoundingClientRect();
      setUp(r.bottom + 150 > window.innerHeight);
    }
    setOpen(v => !v);
  };

  return (
    <div className="picker" ref={root}>
      <button
        type="button"
        className="picker-btn focus-material"
        aria-haspopup="menu"
        aria-expanded={open}
        aria-label={label ?? 'Choose destination'}
        onClick={toggle}
      >
        <Icon name="folder" size={13} />
        <span>{shortPath(value)}</span>
        <Icon name="chevron" size={11} className="picker-chev" />
      </button>
      {open && (
        <div className={`picker-menu popover-material${up ? ' up' : ''}`} role="menu">
          <span className="picker-head">File into</span>
          {DESTINATION_OPTIONS.map(p => (
            <button
              type="button"
              role="menuitemradio"
              aria-checked={p === value}
              key={p}
              className={`picker-row focus-material${p === value ? ' on' : ''}`}
              onClick={() => { onChange(p); setOpen(false); }}
            >
              <Icon name="folder" size={13} />
              <span>{shortPath(p)}</span>
              {p === value && <Icon name="check" size={13} />}
            </button>
          ))}
        </div>
      )}
    </div>
  );
}

/* ---------------------------------------------------------------- overlays */

export function Toast({ title, body, onUndo, onClose }: { title: string; body: string; onUndo?: () => void; onClose: () => void }) {
  const d = useDur(200);
  return (
    <motion.div
      className="toast toast-material"
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: 12 }}
      transition={{ duration: d, ease: [0.2, 0, 0, 1] }}
    >
      <span className="toast-mark"><Icon name="check" size={15} play /></span>
      <span className="toast-copy">
        <strong>{title}</strong>
        <span>{body}</span>
      </span>
      {onUndo && <TextBtn onClick={onUndo} strong>Undo</TextBtn>}
      <button type="button" className="toast-close focus-material" onClick={onClose} aria-label="Close">
        <Icon name="close" size={12} />
      </button>
    </motion.div>
  );
}

export function ArrivalPill({ name, origin, onReview, onClose }: { name: string; origin: string; onReview: () => void; onClose: () => void }) {
  const d = useDur(220);
  return (
    <motion.div
      className="arrival-pill arrival-material"
      initial={{ opacity: 0, y: 14 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: 14 }}
      transition={{ duration: d, ease: [0.2, 0, 0, 1] }}
    >
      <SourceTile source="gmail" size={20} />
      <span className="arrival-copy">
        <strong>{name}</strong>
        <span>Named from {origin} · filed into Documents</span>
      </span>
      <TextBtn onClick={onReview} strong>Review</TextBtn>
      <button type="button" className="arrival-close focus-material" onClick={onClose} aria-label="Dismiss">
        <Icon name="close" size={12} />
      </button>
    </motion.div>
  );
}

export function FileMeta({ entry }: { entry: Entry }) {
  return (
    <span className="file-meta">
      <SourceTile source={entry.source} size={16} />
      <span>{entry.origin}</span>
      {entry.was && <span className="file-was">was {entry.was}</span>}
    </span>
  );
}

/* Reusable confirm popover for actions that move or remove data. */
export function ConfirmPopover({
  label,
  title,
  body,
  confirmLabel,
  destructive = false,
  disabled = false,
  variant = 'secondary',
  className,
  place = 'bottom',
  align = 'right',
  onConfirm
}: {
  label: React.ReactNode;
  title: string;
  body: string;
  confirmLabel: string;
  destructive?: boolean;
  disabled?: boolean;
  variant?: 'primary' | 'secondary' | 'destructive' | 'ghost';
  className?: string;
  place?: 'top' | 'bottom';
  align?: 'left' | 'right';
  onConfirm: () => void;
}) {
  const [open, setOpen] = React.useState(false);
  const root = React.useRef<HTMLSpanElement>(null);

  React.useEffect(() => {
    if (!open) return;
    const away = (e: PointerEvent) => {
      if (!root.current?.contains(e.target as Node)) setOpen(false);
    };
    const esc = (e: KeyboardEvent) => e.key === 'Escape' && setOpen(false);
    window.addEventListener('pointerdown', away);
    window.addEventListener('keydown', esc);
    return () => {
      window.removeEventListener('pointerdown', away);
      window.removeEventListener('keydown', esc);
    };
  }, [open]);

  return (
    <span className="confirm-wrap" ref={root}>
      <button
        type="button"
        className={className ?? `btn btn-${variant} focus-material`}
        disabled={disabled}
        aria-expanded={open}
        onClick={e => { e.stopPropagation(); setOpen(v => !v); }}
      >
        {label}
      </button>
      {open && (
        <span
          className={`confirm-pop popover-material place-${place} align-${align}`}
          role="dialog"
          aria-label={title}
          onClick={e => e.stopPropagation()}
        >
          <strong>{title}</strong>
          <span>{body}</span>
          <span className="confirm-actions">
            <Btn onClick={() => setOpen(false)}>Cancel</Btn>
            <Btn
              variant={destructive ? 'destructive' : 'primary'}
              onClick={() => { setOpen(false); onConfirm(); }}
            >
              {confirmLabel}
            </Btn>
          </span>
        </span>
      )}
    </span>
  );
}
