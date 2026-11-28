import React from 'react';
import { useStore } from '../state';
import { Btn, ConfirmPopover, EmptyState, FileGlyph, SourceGlyph, TextBtn, Tick, Why } from '../components';
import { Icon } from './icons';
import { Toolbar, type AppProps } from './MulaApp';

export function Cleanup({ onOpenFolder }: AppProps) {
  const s = useStore();
  const [checked, setChecked] = React.useState<string[]>([]);

  const items = s.cleanup;

  React.useEffect(() => {
    setChecked(items.map(e => e.id));
  }, [items.length]);

  const toggle = (id: string) =>
    setChecked(c => (c.includes(id) ? c.filter(x => x !== id) : [...c, id]));

  const trash = () => {
    const ids = checked;
    s.trashEntries(ids);
    setChecked([]);
  };

  if (items.length === 0) {
    return (
      <>
        <Toolbar title="Cleanup" sub="Nothing to suggest" />
        <div className="scr">
          <EmptyState
            kicker="All clear"
            title="You're clear for today."
            body="No installers left in Downloads. Mula checks again tomorrow at 9:00."
          >
            <Btn onClick={() => onOpenFolder('Trash')}>Open Trash</Btn>
            <Btn variant="primary" onClick={() => onOpenFolder('Downloads')}>See Downloads</Btn>
          </EmptyState>
        </div>
      </>
    );
  }

  return (
    <>
      <Toolbar title="Cleanup" sub={`${items.length} installers in Downloads`} />

      <div className="scr">
        <div className="clean-list">
          {items.map(e => (
            <div
              key={e.id}
              className={`clean-row${checked.includes(e.id) ? ' on' : ''}`}
              onClick={() => toggle(e.id)}
            >
              <button
                type="button"
                role="checkbox"
                aria-checked={checked.includes(e.id)}
                aria-label={`Select ${e.name}`}
                className={`check focus-material${checked.includes(e.id) ? ' on' : ''}`}
                onClick={ev => { ev.stopPropagation(); toggle(e.id); }}
              >
                {checked.includes(e.id) && <Tick size={12} />}
              </button>
              <span className="clean-body">
                <span className="clean-top">
                  <FileGlyph name={e.name} size={20} />
                  <span className="clean-name">{e.name}</span>
                  {e.source !== 'unknown' && (
                    <span className="clean-origin">
                      <SourceGlyph source={e.source} size={11} />
                      <span>{e.origin}</span>
                    </span>
                  )}
                  <span className="clean-size mono">{e.size}</span>
                </span>
                <span className="clean-sentence">{e.sentence ?? 'Mula found no reason to keep this installer.'}</span>
              </span>
              <span className="clean-actions" onClick={ev => ev.stopPropagation()}>
                <Why
                  title="Why this one?"
                  lines={[
                    ['Checked', 'Applications, for a matching app.'],
                    ['Found', e.sentence?.split('. ')[0] ?? 'No app claimed this download.'],
                    ['Rule', 'Only installers are suggested, and they move to Trash first.']
                  ]}
                />
                <button
                  type="button"
                  className="clean-open focus-material"
                  onClick={() => onOpenFolder('Downloads')}
                  aria-label={`Show ${e.name} in Downloads`}
                >
                  <Icon name="folderOpen" size={14} />
                </button>
              </span>
            </div>
          ))}
        </div>

        <p className="clean-note">Moved to Trash first. Undo is in the toast.</p>
      </div>

      <footer className="scr-foot">
        <span className="foot-note">{checked.length} of {items.length} selected</span>
        <TextBtn onClick={() => setChecked(items.map(e => e.id))}>Select all</TextBtn>
        <ConfirmPopover
          label={`Move ${checked.length} to Trash`}
          variant="destructive"
          disabled={checked.length === 0}
          title={`Move ${checked.length} ${checked.length === 1 ? 'installer' : 'installers'} to Trash?`}
          body="They wait in Trash until you empty it. Undo is in the toast either way."
          confirmLabel="Move to Trash"
          destructive
          place="top"
          align="right"
          onConfirm={trash}
        />
      </footer>
    </>
  );
}
