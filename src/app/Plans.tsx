import React from 'react';
import { useStore } from '../state';
import { Btn, TextBtn, Tick } from '../components';
import { plans } from '../data/files';
import { Toolbar } from './MulaApp';
import { Activate } from './Activate';
import type { Screen } from '../desktop/types';

const ROWS: [string, ...string[]][] = [
  ['Files read', '500', 'Unlimited', 'Unlimited', 'Unlimited'],
  ['Macs', '1', '1', '2', '3–5 seats'],
  ['Names from origin', 'yes', 'yes', 'yes', 'yes'],
  ['Cleanup suggestions', 'yes', 'yes', 'yes', 'yes'],
  ['Search inside documents', 'no', 'yes', 'yes', 'yes'],
  ['Shared naming rules', 'no', 'no', 'no', 'yes'],
  ['Updates', '1.x', '1.x', '1.x', '1.x']
];

export function Plans({ onScreen }: { onScreen: (s: Screen) => void }) {
  const s = useStore();
  const [act, setAct] = React.useState(false);

  const choose = (id: (typeof plans)[number]['id']) => {
    s.setPlan(id);
    if (id === 'community') {
      s.setToast({
        title: 'Community plan kept',
        body: 'Every feature in this prototype stays available',
        onUndo: () => s.setToast(null)
      });
      onScreen({ name: 'settings' });
      return;
    }
    setAct(true);
  };

  return (
    <>
      <Toolbar title="Plans" sub="One payment. No subscription." />
      <div className="scr">
        <div className="plan-table">
          <div className="plan-row plan-head-row">
            <span className="plan-label" />
            {plans.map(p => {
              const current = s.plan === p.id;
              return (
                <div className={`plan-cell${current ? ' on' : ''}`} key={p.id}>
                  <span className="plan-name">{p.name}</span>
                  <strong className="plan-price">{p.price}</strong>
                  <span className="plan-note">{p.note}</span>
                  {current ? (
                    <span className="plan-tag">Current</span>
                  ) : (
                    <Btn onClick={() => choose(p.id)}>{p.id === 'community' ? 'Use Community' : 'Choose'}</Btn>
                  )}
                </div>
              );
            })}
          </div>

          {ROWS.map(row => (
            <div className="plan-row" key={row[0]}>
              <span className="plan-label">{row[0]}</span>
              {row.slice(1).map((v, i) => (
                <span className="plan-val" key={i}>
                  {v === 'yes' ? <span className="plan-yes"><Tick size={12} /></span> : v === 'no' ? <span className="plan-no">—</span> : v}
                </span>
              ))}
            </div>
          ))}
        </div>

        <div className="plans-foot">
          <span>Prices in pesos, one time. Activation is local.</span>
          <TextBtn onClick={() => onScreen({ name: 'settings' })}>Back to Settings</TextBtn>
        </div>
      </div>

      {act && (
        <div className="app-scrim scrim-material" onClick={() => setAct(false)}>
          <div className="activate-sheet sheet-material" onClick={e => e.stopPropagation()}>
            <Activate
              flat
              onDone={() => { setAct(false); onScreen({ name: 'settings' }); }}
              onPlans={() => setAct(false)}
            />
          </div>
        </div>
      )}
    </>
  );
}
