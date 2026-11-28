import React from 'react';
import './spotlight.css';
import { useStore } from '../state';
import { relativeTime } from '../data/files';
import { FileGlyph, FolderChip, SourceGlyph } from '../components';
import { Icon } from './icons';

/* Mula's search where the system one would be. One field: names, origins and
   what is inside documents, all at once. */

export function Spotlight({
  onClose, onOpen, onReveal
}: {
  onClose: () => void;
  onOpen: (fileId: string) => void;
  onReveal: (fileId: string) => void;
}) {
  const s = useStore();
  const [query, setQuery] = React.useState('');
  const [selected, setSelected] = React.useState(0);
  const input = React.useRef<HTMLInputElement>(null);
  const pool = s.entries;

  React.useEffect(() => {
    input.current?.focus();
  }, []);

  const q = query.trim().toLowerCase();
  const matches = (q
    ? pool.filter(f => `${f.name} ${f.origin} ${f.snippet} ${f.folder}`.toLowerCase().includes(q))
    : pool.filter(f => f.folder === 'Downloads').slice(0, 6)
  ).slice(0, 6);

  React.useEffect(() => setSelected(0), [query]);

  const onKey = (e: React.KeyboardEvent) => {
    if (e.key === 'ArrowDown') { e.preventDefault(); setSelected(v => Math.min(v + 1, Math.max(0, matches.length - 1))); }
    if (e.key === 'ArrowUp') { e.preventDefault(); setSelected(v => Math.max(0, v - 1)); }
    if (e.key === 'Enter' && matches[selected]) {
      e.preventDefault();
      if (e.metaKey) onOpen(matches[selected].id);
      else onReveal(matches[selected].id);
    }
    if (e.key === 'Escape') { e.preventDefault(); onClose(); }
  };

  const mark = (text: string) => {
    if (!q) return text;
    const i = text.toLowerCase().indexOf(q);
    if (i < 0) return text;
    return (
      <>
        {text.slice(0, i)}
        <mark>{text.slice(i, i + q.length)}</mark>
        {text.slice(i + q.length)}
      </>
    );
  };

  const inside = (text: string) => {
    if (!q) return null;
    const i = text.toLowerCase().indexOf(q);
    if (i < 0) return null;
    const start = Math.max(0, i - 26);
    const end = Math.min(text.length, i + q.length + 34);
    return `…${text.slice(start, end)}…`;
  };

  return (
    <div className="spot-scrim scrim-material" onPointerDown={onClose}>
      <div className="spot spotlight-material" onPointerDown={e => e.stopPropagation()} role="dialog" aria-label="Search files">
        <div className="spot-field">
          <span className="spot-glyph"><Icon name="search" size={18} /></span>
          <input
            ref={input}
            value={query}
            onChange={e => setQuery(e.target.value)}
            onKeyDown={onKey}
            placeholder="Search names, origins and what is inside"
            aria-label="Search files"
            spellCheck={false}
          />
          {query && (
            <button type="button" className="spot-clear" onClick={() => setQuery('')} aria-label="Clear">
              <Icon name="close" size={12} />
            </button>
          )}
        </div>

        <div className="spot-results">
          {matches.length === 0 ? (
            <div className="spot-empty">
              <strong>No file matches “{query}”.</strong>
              <span>Try a sender, a folder, or a word from inside the document.</span>
            </div>
          ) : (
            matches.map((f, i) => (
              <button
                key={f.id}
                type="button"
                className={`spot-row${i === selected ? ' on' : ''}`}
                onMouseEnter={() => setSelected(i)}
                onClick={() => onReveal(f.id)}
              >
                <FileGlyph name={f.name} size={22} />
                <span className="spot-row-text">
                  <span className="spot-name">{mark(f.name)}</span>
                  <span className="spot-origin">
                    <SourceGlyph source={f.source} size={11} />
                    <span>{mark(f.origin)} · {relativeTime(f.minutesAgo)}</span>
                  </span>
                  {inside(f.snippet) && (
                    <span className="spot-inside">
                      found inside: {mark(inside(f.snippet) ?? '')}
                    </span>
                  )}
                </span>
                <FolderChip path={f.folder} />
                {i === selected && <span className="spot-return">↵</span>}
              </button>
            ))
          )}
        </div>

        <div className="spot-keymap">
          <span>↑↓ navigate</span>
          <span>↵ show in Finder</span>
          <span>⌘↵ open in Mula</span>
          <span>esc dismiss</span>
          <span className="spot-brand">One search, no modes</span>
        </div>
      </div>
    </div>
  );
}
