import React from 'react';
import './finder.css';
import { useStore } from '../state';
import { Btn, ConfirmPopover, FileGlyph, TextBtn } from '../components';
import { categoryList, fileKind, relativeTime, type Entry } from '../data/files';
import { Icon } from '../app/icons';

type Props = {
  folder: string;
  onFolder: (f: string) => void;
  selectedId: string | null;
  onSelect: (id: string | null) => void;
  onPreview: (entry: Entry) => void;
  onOpen: (fileId: string) => void;
};

type SortKey = 'name' | 'date' | 'size' | 'kind';

function kb(size: string) {
  const [n, unit] = size.split(' ');
  const v = parseFloat(n) || 0;
  return unit === 'GB' ? v * 1024 * 1024 : unit === 'MB' ? v * 1024 : v;
}

function FolderArt({ size = 22 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <path d="M2.4 6.4c0-1 .8-1.8 1.8-1.8h4.6l2.1 2.3h8.9c1 0 1.8.8 1.8 1.8v8.9c0 1-.8 1.8-1.8 1.8H4.2c-1 0-1.8-.8-1.8-1.8z" fill="var(--brand-100)" stroke="var(--brand-400)" strokeWidth="1.2" />
    </svg>
  );
}

export function Finder({ folder, onFolder, selectedId, onSelect, onPreview, onOpen }: Props) {
  const s = useStore();
  const [query, setQuery] = React.useState('');
  const [draft, setDraft] = React.useState('');
  const [sort, setSort] = React.useState<SortKey>('name');
  const [asc, setAsc] = React.useState(true);
  const [history, setHistory] = React.useState<string[]>([folder]);
  const [pos, setPos] = React.useState(0);
  const last = React.useRef(folder);

  const isTrash = folder === 'Trash';
  const isDocuments = folder === 'Documents';
  const isRecents = folder === 'Recents';
  const isMula = folder === 'Mula';
  const parts = folder.split('/');
  const title = isRecents ? 'Recents' : isMula ? 'Mula' : parts[parts.length - 1];

  React.useEffect(() => {
    if (last.current === folder) return;
    last.current = folder;
    setHistory(h => [...h.slice(0, pos + 1), folder].slice(-24));
    setPos(p => p + 1);
  }, [folder, pos]);

  const navigate = (f: string) => {
    last.current = f;
    onFolder(f);
    onSelect(null);
    setQuery('');
  };

  const back = () => {
    if (pos === 0) return;
    const f = history[pos - 1];
    last.current = f;
    setPos(pos - 1);
    onFolder(f);
    onSelect(null);
    setQuery('');
  };

  const forward = () => {
    if (pos >= history.length - 1) return;
    const f = history[pos + 1];
    last.current = f;
    setPos(pos + 1);
    onFolder(f);
    onSelect(null);
    setQuery('');
  };

  const list = isTrash
    ? s.trash
    : isMula
      ? s.entries.filter(e => e.filedAt || e.was)
      : isRecents
        ? s.entries.filter(e => e.recent || e.filedAt)
        : s.entries.filter(e => e.folder === folder);

  const q = query.trim().toLowerCase();
  const filtered = q ? list.filter(e => `${e.name} ${e.origin} ${e.snippet} ${e.was ?? ''}`.toLowerCase().includes(q)) : list;

  const sorted = [...filtered].sort((a, b) => {
    const dir = asc ? 1 : -1;
    if (sort === 'date') return (a.minutesAgo - b.minutesAgo) * dir;
    if (sort === 'size') return (kb(a.size) - kb(b.size)) * dir;
    if (sort === 'kind') return fileKind(a.name).label.localeCompare(fileKind(b.name).label) * dir;
    return a.name.localeCompare(b.name) * dir;
  });

  const selected = list.find(e => e.id === selectedId) ?? null;

  React.useEffect(() => {
    setDraft(selected?.name ?? '');
  }, [selected?.id, selected?.name]);

  const sortBy = (key: SortKey) => {
    if (sort === key) setAsc(v => !v);
    else { setSort(key); setAsc(true); }
  };

  const folders = categoryList
    .map(c => ({ ...c, path: s.destinations[c.id] }))
    .filter(c => !q || c.name.toLowerCase().includes(q) || c.path.toLowerCase().includes(q));

  const head = (label: string, key?: SortKey, right?: boolean) =>
    key ? (
      <button
        type="button"
        className={`fx-col focus-material${right ? ' right' : ''}${sort === key ? ' on' : ''}`}
        onClick={() => sortBy(key)}
      >
        {label}{sort === key && <span className="fx-sort">{asc ? '↑' : '↓'}</span>}
      </button>
    ) : (
      <span className={`fx-col${right ? ' right' : ''}`}>{label}</span>
    );

  const tag = selected && (selected.filedAt || selected.was) ? 'Mula' : null;

  return (
    <div className="fx">
      <aside className="fx-side">
        <span className="fx-label">Favourites</span>
        <button type="button" className={`fx-nav focus-material${isRecents ? ' on selection-material' : ''}`} onClick={() => navigate('Recents')}>
          <Icon name="clock" size={14} />
          <span>Recents</span>
          <i className="fx-count">{s.entries.filter(e => e.recent || e.filedAt).length}</i>
        </button>
        {['Downloads', 'Desktop', 'Documents'].map(name => (
          <React.Fragment key={name}>
            <button
              type="button"
              className={`fx-nav focus-material${folder === name ? ' on selection-material' : ''}`}
              onClick={() => navigate(name)}
            >
              <Icon name="folder" size={14} />
              <span>{name}</span>
              <i className="fx-count">{s.entries.filter(e => e.folder === name).length}</i>
            </button>
            {name === 'Documents' && (
              <div className="fx-children">
                {categoryList.map(c => {
                  const path = s.destinations[c.id];
                  return (
                    <button
                      type="button"
                      key={c.id}
                      className={`fx-child focus-material${folder === path ? ' on selection-material' : ''}`}
                      onClick={() => navigate(path)}
                    >
                      <span>{c.short}</span>
                      <i className="fx-count">{s.entries.filter(e => e.folder === path).length}</i>
                    </button>
                  );
                })}
              </div>
            )}
          </React.Fragment>
        ))}
        <button type="button" className={`fx-nav focus-material${isTrash ? ' on selection-material' : ''}`} onClick={() => navigate('Trash')}>
          <Icon name="trash" size={14} />
          <span>Trash</span>
          <i className="fx-count">{s.trash.length}</i>
        </button>

        <span className="fx-label fx-label-gap">Tags</span>
        <button type="button" className={`fx-nav focus-material${isMula ? ' on selection-material' : ''}`} onClick={() => navigate('Mula')}>
          <span className="fx-tag-dot" aria-hidden="true" />
          <span>Mula</span>
          <i className="fx-count">{s.entries.filter(e => e.filedAt || e.was).length}</i>
        </button>
      </aside>

      <div className="fx-main">
        <header className="fx-head">
          <span className="fx-nav-btns">
            <button type="button" className="fx-navbtn focus-material" onClick={back} disabled={pos === 0} aria-label="Back">
              <Icon name="chevron" size={12} className="flip" />
            </button>
            <button type="button" className="fx-navbtn focus-material" onClick={forward} disabled={pos >= history.length - 1} aria-label="Forward">
              <Icon name="chevron" size={12} />
            </button>
          </span>

          <div className="fx-crumb">
            {parts.length > 1 && (
              <>
                <button type="button" className="fx-crumb-btn" onClick={() => navigate(parts[0])}>{parts[0]}</button>
                <Icon name="chevron" size={10} />
              </>
            )}
            <span className="fx-title">{title}</span>
          </div>

          <label className="fx-search">
            <Icon name="search" size={13} />
            <input
              value={query}
              onChange={e => setQuery(e.target.value)}
              placeholder="Search"
              aria-label={`Search ${title}`}
              spellCheck={false}
            />
            {query && (
              <button type="button" className="fx-search-clear" onClick={() => setQuery('')} aria-label="Clear search">
                <Icon name="close" size={10} />
              </button>
            )}
          </label>

          {isTrash && s.trash.length > 0 && (
            <ConfirmPopover
              label="Empty"
              variant="destructive"
              title={`Empty ${s.trash.length} ${s.trash.length === 1 ? 'item' : 'items'} from Trash?`}
              body="They will be removed from Trash. You can undo from the toast."
              confirmLabel="Empty Trash"
              destructive
              place="bottom"
              align="right"
              onConfirm={() => s.emptyTrash()}
            />
          )}
        </header>

        <div className="fx-cols">
          {head('Name', 'name')}
          {head('Date modified', 'date')}
          {head('Size', 'size', true)}
          {head('Kind', 'kind')}
          <span className="fx-col">Tags</span>
        </div>

        <div className={`fx-body${selected ? ' with-info' : ''}`}>
          <div className="fx-rows">
            {isDocuments ? (
              folders.length === 0 ? (
                <div className="fx-empty-state">
                  <FolderArt size={46} />
                  <strong>No folder matches “{query}”.</strong>
                  <span>Try a name like Reports or Invoices.</span>
                </div>
              ) : (
                folders.map(c => {
                  const count = s.entries.filter(e => e.folder === c.path).length;
                  return (
                    <button
                      type="button"
                      key={c.id}
                      className="fx-row fx-folder-row focus-material"
                      onClick={() => navigate(c.path)}
                      onDoubleClick={() => navigate(c.path)}
                    >
                      <span className="fx-name">
                        <FolderArt />
                        <span className="fx-name-text"><span className="fx-file">{c.name}</span></span>
                      </span>
                      <span className="fx-date">—</span>
                      <span className="fx-size right">—</span>
                      <span className="fx-kind">Folder</span>
                      <span className="fx-tags">{count} {count === 1 ? 'item' : 'items'}</span>
                    </button>
                  );
                })
              )
            ) : sorted.length === 0 ? (
              <div className="fx-empty-state">
                <FolderArt size={46} />
                <strong>{q ? `No file matches “${query}”.` : `${title} is empty.`}</strong>
                <span>{q ? 'Try a name, an origin, or a word from inside the document.' : isTrash ? 'Files you remove wait here until you empty it.' : 'New downloads show up here with their origin.'}</span>
              </div>
            ) : (
              sorted.map(e => {
                const kind = fileKind(e.name);
                return (
                  <button
                    type="button"
                    key={e.id}
                    className={`fx-row focus-material${selectedId === e.id ? ' on selection-material' : ''}${e.incoming ? ' incoming' : ''}`}
                    onClick={() => onSelect(e.id)}
                    onDoubleClick={() => onPreview(e)}
                  >
                    <span className="fx-name">
                      <FileGlyph name={e.name} />
                      <span className="fx-name-text">
                        <span className="fx-file">{e.incoming ? 'Document(1).pdf' : e.name}</span>
                        {e.incoming ? (
                          <span className="fx-progress"><i /></span>
                        ) : e.was ? (
                          <span className="fx-was">was {e.was}</span>
                        ) : null}
                      </span>
                    </span>
                    <span className="fx-date">{e.incoming ? 'Downloading…' : e.filedAt ?? relativeTime(e.minutesAgo)}</span>
                    <span className="fx-size right">{e.size}</span>
                    <span className="fx-kind">{kind.label}</span>
                    <span className="fx-tags">{(e.filedAt || e.was) && <span className="fx-tag">Mula</span>}</span>
                  </button>
                );
              })
            )}
          </div>

          {selected && (
            <aside className="fx-info">
              <header className="fx-info-head">
                <span className="fx-info-title">Get info</span>
                <button type="button" className="fx-info-close focus-material" onClick={() => onSelect(null)} aria-label="Close info">
                  <Icon name="close" size={11} />
                </button>
              </header>

              <div className="fx-info-file">
                <FileGlyph name={selected.name} size={40} />
                <span className="fx-info-name">{selected.name}</span>
              </div>

              <dl className="fx-info-list">
                <div><dt>Kind</dt><dd>{fileKind(selected.name).label}</dd></div>
                <div><dt>Size</dt><dd>{selected.size}</dd></div>
                <div><dt>Where</dt><dd>{selected.folder}</dd></div>
                <div><dt>Where from</dt><dd>{selected.source === 'unknown' ? 'Not recorded' : selected.origin}</dd></div>
                {selected.was && <div><dt>Was</dt><dd className="mono">{selected.was}</dd></div>}
                <div><dt>Tags</dt><dd>{tag ? <span className="fx-tag">{tag}</span> : '—'}</dd></div>
              </dl>

              {!isTrash && (
                <label className="fx-info-field">
                  <span>Name</span>
                  <input
                    value={draft}
                    onChange={ev => { setDraft(ev.target.value); s.rename(selected.id, ev.target.value); }}
                    onBlur={() => draft.trim() && s.learn(draft.trim())}
                    spellCheck={false}
                    placeholder="Name this file"
                  />
                </label>
              )}

              <div className="fx-info-actions">
                <Btn onClick={() => onPreview(selected)}>Open</Btn>
                <Btn onClick={() => onOpen(selected.id)}>Show in Mula</Btn>
                {selected.filedAt && (
                  <ConfirmPopover
                    label="Move back to Downloads"
                    title="Move back to Downloads?"
                    body={selected.was ? `Restores "${selected.was}" to Downloads.` : `Moves "${selected.name}" back to Downloads.`}
                    confirmLabel="Move back"
                    place="top"
                    align="right"
                    onConfirm={() => s.undoEntry(selected.id)}
                  />
                )}
                {isTrash ? (
                  <Btn variant="primary" onClick={() => { s.restoreTrash(selected.id); onSelect(null); }}>Put back</Btn>
                ) : (
                  <ConfirmPopover
                    label="Move to Trash"
                    className="text-btn focus-material"
                    title={`Move "${selected.name}" to Trash?`}
                    body="It waits in Trash until you empty it."
                    confirmLabel="Move to Trash"
                    destructive
                    place="top"
                    align="right"
                    onConfirm={() => { s.trashEntries([selected.id]); onSelect(null); }}
                  />
                )}
              </div>
            </aside>
          )}
        </div>

        <footer className="fx-foot">
          <span>{sorted.length} {sorted.length === 1 ? 'item' : 'items'}</span>
          {selected && <span>1 selected</span>}
          <span className="fx-avail">1.2 GB available</span>
        </footer>
      </div>
    </div>
  );
}
