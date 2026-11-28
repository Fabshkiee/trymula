import React from 'react';
import { useStore } from '../state';
import { Btn, FolderPicker, SectionHead, TextBtn } from '../components';
import { categoryList, plans } from '../data/files';
import { Icon } from './icons';
import { Toolbar, type AppProps } from './MulaApp';
import { Activate } from './Activate';

export function Settings({ onScreen }: AppProps) {
  const s = useStore();
  const [act, setAct] = React.useState(false);
  const chosen = plans.find(p => p.id === s.plan) ?? plans[0];

  return (
    <>
      <Toolbar title="Settings" sub="Every setting is a choice you can see the effect of" />
      <div className="scr narrow">
        <div className="group">
          <SectionHead title="Account" action={<TextBtn onClick={() => onScreen({ name: 'plans' })}>See plans</TextBtn>} />
          <div className="group-box">
            <div className="set-row">
              <span className="set-pair">
                <Icon name="card" size={14} />
                {chosen.name} · {chosen.price}
              </span>
              {s.licensed ? (
                <span className="set-mono">Licence •••• 8F2C</span>
              ) : (
                <Btn onClick={() => setAct(true)}>Activate Mula</Btn>
              )}
            </div>
            <div className="set-row">
              <span>This Mac</span>
              <span className="set-mono">{s.licensed ? '1 of 1 in use' : 'not activated'}</span>
            </div>
          </div>
        </div>

        <div className="group">
          <SectionHead title="Guidance" />
          <div className="group-box">
            <div className="set-row">
              <span className="set-pair">
                <Icon name="sparkle" size={14} />
                Show the tour after setup
              </span>
              <button
                type="button"
                role="switch"
                aria-checked={s.guide.on}
                className={`switch focus-material${s.guide.on ? ' on' : ''}`}
                onClick={() => s.setGuideEnabled(!s.guide.on)}
              >
                <i />
              </button>
            </div>
            <div className="set-row">
              <span>Run the tour now</span>
              <Btn onClick={s.startGuide}>Show guide</Btn>
            </div>
          </div>
        </div>

        <div className="group">
          <SectionHead title="Folders" note="Mula watches three, files into four" />
          <div className="group-box">
            <div className="set-row">
              <span className="set-pair"><Icon name="folder" size={14} />Watching</span>
              <span className="set-chips">
                {s.watching.map(w => <span className="set-chip" key={w}>{w}</span>)}
              </span>
            </div>
            {categoryList.map(c => (
              <div className="set-row" key={c.id}>
                <span className="set-pair"><Icon name="move" size={14} />{c.name}</span>
                <FolderPicker
                  value={s.destinations[c.id]}
                  onChange={p => s.setDestination(c.id, p)}
                  label={`Destination for ${c.name}`}
                />
              </div>
            ))}
          </div>
        </div>

        <div className="group">
          <SectionHead title="Storage" action={<TextBtn onClick={() => onScreen({ name: 'plans' })}>Upgrade</TextBtn>} />
          <div className="group-box">
            <div className="set-row set-storage">
              <span className="set-pair"><Icon name="storage" size={14} />Files read</span>
              <span className="set-mono">{s.applied ? '368 of 500' : '0 of 500'}</span>
            </div>
            <i className="meter wide"><i style={{ width: s.applied ? '73.6%' : '0%' }} /></i>
            <div className="set-row">
              <span className="set-note">Community reads the first 500 files. Paid plans remove the cap.</span>
              <Btn onClick={() => onScreen({ name: 'plans' })}>Compare plans</Btn>
            </div>
          </div>
        </div>

        <div className="scr-foot inline">
          <Btn onClick={() => onScreen({ name: 'home' })}>Back to Home</Btn>
        </div>
      </div>

      {act && (
        <div className="app-scrim scrim-material" onClick={() => setAct(false)}>
          <div className="activate-sheet sheet-material" onClick={e => e.stopPropagation()}>
            <Activate
              flat
              onDone={() => setAct(false)}
              onPlans={() => { setAct(false); onScreen({ name: 'plans' }); }}
            />
          </div>
        </div>
      )}
    </>
  );
}
