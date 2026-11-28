import React from 'react';
import { useStore } from '../state';
import { Btn, FolderPicker, KeyHint, SourceTile, TextBtn } from '../components';
import { relativeTime, type Entry } from '../data/files';
import { Icon } from './icons';

export function Context({
  fileId, onClose, onPreview, onReveal
}: {
  fileId: string;
  onClose: () => void;
  onPreview: (e: Entry) => void;
  onReveal: (e: Entry) => void;
}) {
  const s = useStore();
  const entry = s.entries.find(x => x.id === fileId) ?? s.filedToday[0] ?? s.entries[0];
  const [draft, setDraft] = React.useState(entry?.name ?? '');

  React.useEffect(() => {
    const esc = (e: KeyboardEvent) => e.key === 'Escape' && onClose();
    window.addEventListener('keydown', esc);
    return () => window.removeEventListener('keydown', esc);
  }, [onClose]);

  if (!entry) return null;

  return (
    <div className="app-scrim scrim-material" onClick={onClose}>
      <div className="context sheet-material" onClick={e => e.stopPropagation()}>
        <div className="context-head">
          <span className="context-title">
            <SourceTile source={entry.source} size={20} />
            <span>
              <strong>{entry.origin === 'Origin unknown' ? 'No origin recorded' : entry.origin}</strong>
              <span>{relativeTime(entry.minutesAgo)} · {entry.size}</span>
            </span>
          </span>
          <button type="button" className="icon-btn focus-material" onClick={onClose} aria-label="Close">
            <Icon name="close" size={13} />
          </button>
        </div>

        <div className="context-path">
          <Icon name="folder" size={12} />
          <span className="mono">{entry.folder}</span>
        </div>

        <p className="context-snippet">{entry.snippet}</p>

        <label className="field">
          <span>Name</span>
          <input
            value={draft}
            onChange={e => { setDraft(e.target.value); s.rename(entry.id, e.target.value); }}
            onBlur={() => draft.trim() && s.learn(draft.trim())}
            spellCheck={false}
            className="mono"
          />
        </label>

        <div className="context-row">
          <span className="context-label">Folder</span>
          <FolderPicker value={entry.destination} onChange={p => s.moveTo(entry.id, p)} />
        </div>

        {entry.was && (
          <span className="context-was">Mula renamed this from <span className="mono">{entry.was}</span> using the origin.</span>
        )}

        <div className="context-actions">
          <Btn variant="primary" onClick={() => onPreview(entry)}>Open file</Btn>
          <Btn onClick={() => { onReveal(entry); onClose(); }}>Show in Finder</Btn>
          <Btn
            onClick={() => { s.undoEntry(entry.id); onClose(); }}
          >
            Undo placement
          </Btn>
        </div>

        <div className="context-foot">
          <KeyHint>esc</KeyHint>
          <span>Nothing here is sent anywhere.</span>
          <TextBtn onClick={() => { s.trashEntries([entry.id]); onClose(); }}>Move to Trash</TextBtn>
        </div>
      </div>
    </div>
  );
}
