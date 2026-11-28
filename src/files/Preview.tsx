import React from 'react';
import { Icon } from '../app/icons';
import { Btn, SourceTile } from '../components';
import type { Entry } from '../data/files';

/* A quiet mock preview: enough page to recognise the file, never fake content
   pretending to be a real reader. */

export function Preview({ entry, onClose }: { entry: Entry; onClose: () => void }) {
  React.useEffect(() => {
    const esc = (e: KeyboardEvent) => e.key === 'Escape' && onClose();
    window.addEventListener('keydown', esc);
    return () => window.removeEventListener('keydown', esc);
  }, [onClose]);

  const image = /\.(png|jpe?g|heic|gif|webp)$/i.test(entry.name);

  return (
    <div className="preview-scrim scrim-material" onClick={onClose}>
      <div className="preview sheet-material" onClick={e => e.stopPropagation()} role="dialog" aria-label={`Preview ${entry.name}`}>
        <header className="preview-head">
          <span className="preview-title">
            <Icon name="file" size={15} />
            <span>{entry.name}</span>
          </span>
          <span className="preview-meta">
            <SourceTile source={entry.source} size={16} />
            {entry.origin} · {entry.size}
          </span>
          <button type="button" className="preview-close focus-material" onClick={onClose} aria-label="Close preview">
            <Icon name="close" size={13} />
          </button>
        </header>

        <div className="preview-body">
          {image ? (
            <div className="preview-image" aria-hidden="true">
              <span className="preview-image-block" />
              <span className="preview-image-caption">{entry.name.replace(/\.[a-z0-9]+$/i, '')}</span>
            </div>
          ) : (
            <article className="preview-page">
              <span className="preview-kicker">{entry.origin}</span>
              <h2>{entry.name.replace(/\.[a-z0-9]+$/i, '').replace(/[_-]+/g, ' ')}</h2>
              <p>{entry.snippet}</p>
              <span className="preview-rule" />
              <p className="preview-dim">
                Filed by Mula on {entry.filedAt ?? 'today'}. Everything in this prototype is sample content.
              </p>
            </article>
          )}
        </div>

        <footer className="preview-foot">
          <span className="preview-path">{entry.folder}</span>
          <Btn onClick={onClose}>Done</Btn>
        </footer>
      </div>
    </div>
  );
}
