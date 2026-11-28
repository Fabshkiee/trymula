import React from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { useStore } from '../state';
import { Btn, EmptyState, FileGlyph, FolderPicker, SourceGlyph, Tick, Why, useDur } from '../components';
import { Icon } from './icons';
import { categoryList, relativeTime, type CategoryId } from '../data/files';
import { Toolbar, type AppProps } from './MulaApp';

/* Declutter: one ticket at a time, decided by ID so the queue never jumps.
   Approving puts a file in the tray; moving the tray is the only commit. */

export function Declutter({ onScreen, onOpenFolder }: AppProps) {
  const s = useStore();
  const [filter, setFilter] = React.useState<CategoryId | 'all'>('all');
  const [currentId, setCurrentId] = React.useState<string | null>(null);
  const [draft, setDraft] = React.useState('');
  const [draftFolder, setDraftFolder] = React.useState('');
  const d = useDur(220);

  const pending = s.queue.filter(e => !s.decisions[e.id]);
  const pool = filter === 'all' ? pending : pending.filter(e => e.category === filter);
  const entry = pool.find(e => e.id === currentId) ?? pool[0];
  const approved = s.queue.filter(e => s.decisions[e.id] === 'approved');
  const approvableCount = pending.filter(e => e.source !== 'unknown' && e.suggestion).length;
  const upNext = pool.slice(0, 4);
  const moreCount = Math.max(0, pool.length - upNext.length);

  React.useEffect(() => {
    if (!entry) return;
    setDraft(entry.suggestion || '');
    setDraftFolder(entry.destination);
  }, [entry?.id, entry?.suggestion, entry?.destination]);

  const advance = (id: string) => {
    const rest = pool.filter(e => e.id !== id);
    setCurrentId(rest[0]?.id ?? null);
  };

  const approve = () => {
    if (!entry || !draft.trim()) return;
    const ext = entry.name.match(/(\.[a-z0-9]+)$/i)?.[1] ?? '';
    const trimmed = draft.trim();
    const finalName = ext && !trimmed.toLowerCase().endsWith(ext.toLowerCase()) ? `${trimmed}${ext}` : trimmed;
    s.rename(entry.id, finalName);
    s.moveTo(entry.id, draftFolder);
    s.decide(entry.id, 'approved');
    advance(entry.id);
  };

  const notNow = () => {
    if (!entry) return;
    s.decide(entry.id, 'skipped');
    advance(entry.id);
  };

  if (s.queue.length === 0) {
    return (
      <>
        <Toolbar title="Declutter" sub="Nothing left to name" />
        <div className="scr">
          <EmptyState
            kicker="All clear"
            title="Every file in Downloads has a name."
            body="New downloads land here with the origin they came from."
          >
            <Btn onClick={() => onOpenFolder('Downloads')}>Open Downloads</Btn>
            <Btn variant="primary" onClick={() => onScreen({ name: 'home' })}>Back to Home</Btn>
          </EmptyState>
        </div>
      </>
    );
  }

  return (
    <>
      <Toolbar title="Declutter" sub={`${s.queue.length} files in Downloads`} />

      <div className="scr declutter">
        <div className="filter-line" role="tablist" aria-label="Filter by folder">
          <button
            type="button"
            role="tab"
            aria-selected={filter === 'all'}
            className={`filter-btn focus-material${filter === 'all' ? ' on' : ''}`}
            onClick={() => { setFilter('all'); setCurrentId(null); }}
          >
            All <i>{pending.length}</i>
          </button>
          {categoryList.filter(c => c.id !== 'installers').map(c => {
            const total = pending.filter(e => e.category === c.id).length;
            return (
              <button
                key={c.id}
                type="button"
                role="tab"
                aria-selected={filter === c.id}
                className={`filter-btn focus-material${filter === c.id ? ' on' : ''}`}
                onClick={() => { setFilter(c.id); setCurrentId(null); }}
              >
                {c.short} <i>{total}</i>
              </button>
            );
          })}
          {approvableCount > 0 && (
            <span className="filter-approve">
              <Btn onClick={s.approveAllSafe}>Approve all</Btn>
            </span>
          )}
        </div>

        {upNext.length > 0 && (
          <div className="up-next" aria-label="Up next">
            <span className="up-next-label">Up next</span>
            <div className="up-next-list">
              {upNext.map(item => (
                <button
                  key={item.id}
                  type="button"
                  className={`up-chip focus-material${entry?.id === item.id ? ' on' : ''}`}
                  onClick={() => setCurrentId(item.id)}
                  title={item.name}
                >
                  <FileGlyph name={item.name} size={13} />
                  <span>{item.name}</span>
                </button>
              ))}
              {moreCount > 0 && <span className="up-more">{moreCount} more</span>}
            </div>
          </div>
        )}

        <div className="review-stage">
          <AnimatePresence mode="wait" initial={false}>
            {entry ? (
              <motion.div
                key={entry.id}
                className="review"
                data-guide="review-card"
                initial={{ opacity: 0, y: -12 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: 10, scaleY: 0.96 }}
                transition={{ duration: d, ease: [0.2, 0, 0, 1] }}
                style={{ transformOrigin: 'top center' }}
              >
                <div className="review-origin">
                  <FileGlyph name={entry.name} size={24} />
                  <span className="review-origin-text">
                    <strong className="review-origin-title">
                      {entry.source !== 'unknown' && <SourceGlyph source={entry.source} size={12} />}
                      <span>{entry.source === 'unknown' ? 'No origin recorded' : entry.origin}</span>
                    </strong>
                    <span>{relativeTime(entry.minutesAgo)} · {entry.size}</span>
                  </span>
                  <span className="review-junk">
                    <span className="review-junk-label">Downloaded as</span>
                    <span className="mono">{entry.name}</span>
                  </span>
                </div>

                <p className="review-snippet">{entry.snippet}</p>

                <div className="review-name">
                  <label className="review-label" htmlFor="review-name">Name it</label>
                  <div className="review-name-row">
                    <input
                      id="review-name"
                      className="review-input mono"
                      value={draft}
                      onChange={e => setDraft(e.target.value)}
                      onKeyDown={e => { if (e.key === 'Enter') { e.preventDefault(); approve(); } }}
                      placeholder={entry.source === 'unknown' ? 'Type a name from what you know' : 'Type the name you would use'}
                      spellCheck={false}
                    />
                  </div>
                  {entry.suggestion && draft !== entry.suggestion && (
                    <button type="button" className="review-suggest" onClick={() => setDraft(entry.suggestion)}>
                      Use Mula&apos;s suggestion: <span className="mono">{entry.suggestion}</span>
                    </button>
                  )}
                </div>

                <div className="review-folder">
                  <span className="review-label">File into</span>
                  <FolderPicker value={draftFolder} onChange={setDraftFolder} />
                  <Why
                    title="Why this name?"
                    lines={[
                      ['Source', entry.source === 'unknown' ? 'No origin recorded' : entry.origin],
                      ['Pattern', 'Sender, subject and month, in the style you picked in setup.'],
                      ['Your call', 'Change the name or the folder before approving.']
                    ]}
                  />
                </div>

                <div className="review-actions">
                  <Btn variant="primary" guide="approve" onClick={approve} disabled={!draft.trim()}>
                    <Tick /> Approve
                  </Btn>
                  <Btn variant="ghost" onClick={notNow}>Not now</Btn>
                  <span className="review-keys">↵ approve</span>
                </div>
              </motion.div>
            ) : (
              <motion.div
                key="reviewed"
                className="review-done"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ duration: d }}
              >
                <span className="review-done-mark"><Tick size={16} /></span>
                <h2>All {s.queue.length} reviewed.</h2>
                <p>Move the approved ones when you are ready. The rest stay in Downloads.</p>
              </motion.div>
            )}
          </AnimatePresence>
        </div>

        {approved.length > 0 && (
          <div className="tray">
            <span className="tray-head">{approved.length} approved</span>
            {approved.map(e => (
              <div className="tray-row" key={e.id}>
                <span className="tray-tick"><Tick size={11} /></span>
                <FileGlyph name={e.name} size={15} />
                <span className="tray-name">{e.name}</span>
                <span className="tray-where">{e.destination.split('/').pop()}</span>
                <button
                  type="button"
                  className="tray-remove focus-material"
                  aria-label={`Remove ${e.name}`}
                  title="Remove"
                  onClick={() => { s.undecide(e.id); setCurrentId(e.id); }}
                >
                  <Icon name="close" size={11} />
                </button>
              </div>
            ))}
          </div>
        )}
      </div>

      <footer className="scr-foot">
        <span className="foot-note">{approved.length} approved</span>
        <Btn variant="primary" guide="apply" onClick={s.applyApproved} disabled={approved.length === 0}>
          Move {approved.length || ''} to {approved.length === 1 ? 'folder' : 'folders'}
        </Btn>
      </footer>
    </>
  );
}
