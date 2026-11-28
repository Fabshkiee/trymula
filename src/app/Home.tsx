import React from 'react';
import { useStore } from '../state';
import { Btn, ConfirmPopover, EmptyState, FileGlyph, SourceGlyph, TextBtn } from '../components';
import { Toolbar, IconBtn, type AppProps } from './MulaApp';

/* Home: one instrument for provenance, one ledger line, one list of what
   changed. Nothing else competes for the eye. */

function ThreadRail({ withOrigin, total }: { withOrigin: number; total: number }) {
  return (
    <svg className="thread-rail" viewBox={`0 0 ${total} 22`} preserveAspectRatio="none" aria-hidden="true">
      {Array.from({ length: total }, (_, i) => (
        <rect
          key={i}
          x={i}
          y={0}
          width={0.58}
          height={22}
          rx={0.29}
          fill={i < withOrigin ? 'var(--brand-500)' : 'var(--hairline)'}
          opacity={i < withOrigin ? 1 : 0.75}
        />
      ))}
    </svg>
  );
}

export function Home({ onScreen, onReveal, onOpenFolder }: AppProps) {
  const s = useStore();
  const [all, setAll] = React.useState(false);
  const [justUndone, setJustUndone] = React.useState<string | null>(null);

  const filed = s.filedToday;
  const shown = all ? filed : filed.slice(0, 5);
  const folders = new Set(filed.map(e => e.folder));
  const unknown = s.total - s.withOrigin;
  const date = new Date('2026-11-28T09:41:00').toLocaleDateString('en-US', { weekday: 'long', month: 'long', day: 'numeric' });

  const undo = (id: string) => {
    s.undoEntry(id);
    setJustUndone(id);
    window.setTimeout(() => setJustUndone(null), 900);
  };

  return (
    <>
      <Toolbar title="Home" sub={date}>
        {s.reviewCount > 0 ? (
          <Btn variant="primary" onClick={() => onScreen({ name: 'cleanup' })}>
            Review {s.reviewCount} {s.reviewCount === 1 ? 'installer' : 'installers'}
          </Btn>
        ) : (
          <Btn onClick={() => onOpenFolder('Downloads')}>Open Downloads</Btn>
        )}
      </Toolbar>

      <div className="scr">
        {!s.applied && filed.length === 0 ? (
          <EmptyState
            kicker="First run"
            title="Nothing filed yet."
            body="Downloads has 30 files waiting. Mula reads where each one came from, then asks before it moves anything."
          >
            <Btn variant="primary" onClick={() => onScreen({ name: 'declutter' })}>Review downloads</Btn>
            <Btn onClick={() => onOpenFolder('Downloads')}>Open Downloads</Btn>
          </EmptyState>
        ) : (
          <>
            <section className="ledger" aria-label="Files with an origin">
              <div className="ledger-top">
                <div className="ledger-figure">
                  <span className="ledger-number">{s.withOrigin}</span>
                  <span className="ledger-of">of {s.total} files</span>
                </div>
                <div className="ledger-copy">
                  <h2>know where they came from.</h2>
                  <p>The other {unknown} arrived without a source: AirDrop, screenshots, saves from apps that record nothing.</p>
                </div>
              </div>
              <ThreadRail withOrigin={s.withOrigin} total={s.total} />
              <div className="ledger-foot">
                <span>{s.queue.length > 0 ? `${s.queue.length} waiting in Downloads` : 'Nothing waiting in Downloads'}</span>
                <span>{filed.length} filed today</span>
                <span>{folders.size} {folders.size === 1 ? 'folder' : 'folders'}</span>
              </div>
            </section>

            <div className="home-head">
              <h2>Today</h2>
              <span className="home-count">{filed.length} filed</span>
              {filed.length > 5 && (
                <TextBtn onClick={() => setAll(v => !v)}>{all ? 'Show fewer' : 'View all'}</TextBtn>
              )}
            </div>

            {shown.length === 0 ? (
              <EmptyState
                kicker="All clear"
                title="Nothing filed today."
                body="Approve a name in Declutter and it shows up here, with the folder it went to."
              >
                <Btn variant="primary" onClick={() => onScreen({ name: 'declutter' })}>Open Declutter</Btn>
              </EmptyState>
            ) : (
              <div className="timeline">
                {shown.map(e => (
                  <div className={`entry-row${justUndone === e.id ? ' flash' : ''}`} key={e.id}>
                    <span className="time-tick">{e.filedAt}</span>
                    <FileGlyph name={e.name} size={20} />
                    <span className="entry-text">
                      <span className="entry-name">{e.name}</span>
                      <span className="entry-origin">
                        {e.source !== 'unknown' && <SourceGlyph source={e.source} size={11} />}
                        <span>{e.origin}</span>
                      </span>
                    </span>
                    <span className="entry-where">{e.folder.split('/').pop()}</span>
                    <span className="entry-actions">
                      <ConfirmPopover
                        label="Undo"
                        className="entry-undo focus-material"
                        title="Undo filing?"
                        body={e.was ? `Moves "${e.was}" back to Downloads.` : `Moves "${e.name}" back to Downloads.`}
                        confirmLabel="Undo filing"
                        place="top"
                        align="right"
                        onConfirm={() => undo(e.id)}
                      />
                      <IconBtn name="folderOpen" label="Show in Finder" onClick={() => onReveal(e)} />
                    </span>
                  </div>
                ))}
              </div>
            )}
          </>
        )}
      </div>
    </>
  );
}
