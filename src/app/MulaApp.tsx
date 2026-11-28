import React from 'react';
import './app.css';
import { useStore } from '../state';
import { Icon, type IconName } from './icons';
import type { Screen } from '../desktop/types';
import type { Entry } from '../data/files';
import { plans } from '../data/files';
import { Home } from './Home';
import { Declutter } from './Declutter';
import { Cleanup } from './Cleanup';
import { Settings } from './Settings';
import { Plans } from './Plans';
import { Context } from './Context';
import { Onboarding } from './Onboarding';
import { Preview } from '../files/Preview';

const NAV: { id: string; label: string; icon: IconName; guide?: string }[] = [
  { id: 'home', label: 'Home', icon: 'home', guide: 'nav-home' },
  { id: 'search', label: 'Search', icon: 'search', guide: 'nav-search' },
  { id: 'declutter', label: 'Declutter', icon: 'declutter', guide: 'nav-declutter' },
  { id: 'cleanup', label: 'Cleanup', icon: 'cleanup', guide: 'nav-cleanup' },
  { id: 'settings', label: 'Settings', icon: 'settings', guide: 'nav-settings' }
];

export type AppProps = {
  screen: Screen;
  onScreen: (s: Screen) => void;
  onSearch: () => void;
  onReveal: (entry: Entry) => void;
  onOpenFolder: (folder: string) => void;
  preview: Entry | null;
  onPreview: (entry: Entry) => void;
  onClosePreview: () => void;
};

export function MulaApp(props: AppProps) {
  const s = useStore();
  const { screen, onScreen, onSearch, preview, onPreview, onClosePreview } = props;
  const plan = plans.find(p => p.id === s.plan) ?? plans[0];
  const read = s.applied ? s.total : 0;

  if (s.phase === 'onboarding') {
    return (
      <Onboarding
        onDone={() => {
          if (s.guide.step === 0) s.setGuideStep(1);
          s.setPhase('app');
        }}
      />
    );
  }

  const nav = (id: string) => {
    if (id === 'search') return onSearch();
    onScreen({ name: id } as Screen);
  };

  const active = screen.name === 'context' ? 'home' : screen.name === 'plans' ? 'settings' : screen.name;

  return (
    <div className="mula">
      <aside className="mula-side sidebar-material">
        <div className="side-top">
          <img src="/assets/app-icon.svg" alt="" className="side-mark" />
          <span className="side-name">Mula</span>
        </div>

        <nav className="nav">
          {NAV.map(n => (
            <button
              key={n.id}
              type="button"
              data-guide={n.guide}
              className={`nav-item focus-material${active === n.id ? ' on selection-material' : ''}`}
              onClick={() => nav(n.id)}
            >
              <Icon name={n.icon} size={16} />
              <span>{n.label}</span>
              {n.id === 'cleanup' && s.reviewCount > 0 && <i className="nav-badge">{s.reviewCount}</i>}
            </button>
          ))}
        </nav>

        <div className="side-foot">
          <span className="side-label">Watching</span>
          <div className="side-folders">
            {s.watching.map(w => (
              <span className="side-folder" key={w}>
                <Icon name="folder" size={12} />
                {w}
              </span>
            ))}
          </div>
          <div className="tier">
            <span className="tier-label">{plan.name} · {read} of 500 files read</span>
            <i className="meter"><i style={{ width: `${(read / 500) * 100}%` }} /></i>
          </div>
        </div>
      </aside>

      <main className="mula-main">
        {screen.name === 'home' && <Home {...props} />}
        {screen.name === 'declutter' && <Declutter {...props} />}
        {screen.name === 'cleanup' && <Cleanup {...props} />}
        {screen.name === 'settings' && <Settings {...props} />}
        {screen.name === 'plans' && <Plans onScreen={onScreen} />}
        {screen.name === 'context' && (
          <Context
            fileId={screen.fileId}
            onClose={() => onScreen({ name: 'home' })}
            onPreview={onPreview}
            onReveal={props.onReveal}
          />
        )}
      </main>

      {preview && <Preview entry={preview} onClose={onClosePreview} />}
    </div>
  );
}

/* Small pieces the screens share. */

export function Toolbar({ title, sub, children }: { title: string; sub?: string; children?: React.ReactNode }) {
  return (
    <header className="toolbar toolbar-material">
      <div className="toolbar-text">
        <h1>{title}</h1>
        {sub && <span>{sub}</span>}
      </div>
      <div className="toolbar-actions">{children}</div>
    </header>
  );
}

export function IconBtn({ name, label, onClick, play }: { name: IconName; label: string; onClick: () => void; play?: boolean }) {
  return (
    <button type="button" className="icon-btn focus-material" onClick={onClick} aria-label={label} title={label}>
      <Icon name={name} size={14} play={play} />
    </button>
  );
}
