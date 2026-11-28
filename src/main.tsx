import React from 'react';
import { createRoot } from 'react-dom/client';
import './tokens.css';
import './material.css';
import './styles.css';
import './components.css';
import { ArrivalPill, MotionContext, Toast } from './components';
import { StoreProvider, useStore } from './state';
import { Desktop } from './desktop/Desktop';
import type { MenuAction, Screen, WinId, WinState } from './desktop/types';
import { MulaApp } from './app/MulaApp';
import { Spotlight } from './app/Spotlight';
import { Finder } from './files/Finder';
import { Preview } from './files/Preview';
import { Launch } from './launch/Launch';
import { Guide } from './guide/Guide';
import type { Entry } from './data/files';

const START: Record<WinId, WinState> = {
  mula: { id: 'mula', title: 'Mula', x: 112, y: 54, w: 940, h: 620, min: false, zoomed: false },
  finder: { id: 'finder', title: 'Finder', x: 420, y: 250, w: 820, h: 440, min: false, zoomed: false }
};

const SCREENS: Record<string, Screen> = {
  onboarding: { name: 'onboarding' },
  activate: { name: 'activate' },
  home: { name: 'home' },
  declutter: { name: 'declutter' },
  cleanup: { name: 'cleanup' },
  settings: { name: 'settings' },
  plans: { name: 'plans' },
  context: { name: 'context', fileId: 'f1' }
};

function Shell() {
  const s = useStore();
  const params = React.useMemo(() => new URLSearchParams(window.location.search), []);
  const [wins, setWins] = React.useState<WinState[]>([]);
  const [active, setActive] = React.useState<WinId | null>(null);
  const [screen, setScreen] = React.useState<Screen>({ name: 'home' });
  const [spot, setSpot] = React.useState(false);
  const [folder, setFolder] = React.useState('Downloads');
  const [selected, setSelected] = React.useState<string | null>(null);
  const [preview, setPreview] = React.useState<{ entry: Entry; where: WinId } | null>(null);
  const [about, setAbout] = React.useState(false);
  const [launching, setLaunching] = React.useState(false);
  /* The launch plays once per page load, the first time the app opens. */
  const armed = React.useRef(!params.has('phase') && !params.has('screen') && params.get('skipLaunch') !== '1');

  React.useEffect(() => {
    if (params.has('obStep')) s.setPhase('onboarding');
    const ph = params.get('phase');
    if (ph === 'onboarding' || ph === 'app') s.setPhase(ph);
    if (params.get('firstRun') === '1') s.setPhase('onboarding');
    const sc = SCREENS[params.get('screen') || ''];
    if (sc || ph) {
      armed.current = false;
      setWins([START.mula]);
      setActive('mula');
    }
    if (sc) { setScreen(sc); s.setPhase('app'); }
    if (params.get('spot') === '1') setSpot(true);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  /* The tour opens on the desktop, pointing at the dock. It hides while the
     first-run setup runs and picks up again at Home afterwards. */
  React.useEffect(() => {
    if (!s.guide.on || params.has('phase') || params.has('screen') || params.has('obStep')) return;
    const t = window.setTimeout(() => s.startGuide(), 520);
    return () => window.clearTimeout(t);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const open = React.useCallback((id: WinId) => {
    if (id === 'mula' && armed.current) {
      armed.current = false;
      setLaunching(true);
    }
    setWins(w => (w.some(x => x.id === id) ? w.map(x => (x.id === id ? { ...x, min: false } : x)) : [...w, START[id]]));
    setActive(id);
  }, []);

  const goto = React.useCallback((sc: Screen) => {
    open('mula');
    setScreen(sc);
  }, [open]);

  const endBoot = React.useCallback(() => setLaunching(false), []);

  const close = (id: WinId) => {
    if (id === 'mula') setLaunching(false);
    setWins(w => w.filter(x => x.id !== id));
    setActive(a => (a === id ? null : a));
  };

  const patch = (id: WinId, next: Partial<WinState>) => setWins(w => w.map(x => (x.id === id ? { ...x, ...next } : x)));

  const showFolder = (path: string, id: string | null = null) => {
    open('finder');
    setFolder(path);
    setSelected(id);
    setPreview(null);
  };

  const reveal = (entry: Entry) => {
    showFolder(entry.folder, entry.id);
  };

  const download = React.useCallback(() => {
    open('finder');
    setFolder('Downloads');
    setSelected('dl');
    s.startDownload();
    window.setTimeout(() => {
      s.finishDownload();
      setFolder(s.destinations.invoices);
      setSelected('dl');
    }, 1700);
  }, [s]);

  React.useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      const el = e.target as HTMLElement | null;
      const typing = !!el && (el.tagName === 'INPUT' || el.tagName === 'TEXTAREA');
      if (((e.metaKey || e.ctrlKey) && e.code === 'Space') || ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k')) {
        e.preventDefault();
        setSpot(v => !v);
        return;
      }
      if (e.key === 'Escape') {
        setSpot(false);
        setPreview(null);
        return;
      }
      if (!typing && !spot && s.guide.step === null && e.key === '1') { e.preventDefault(); download(); }
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [spot, download, s.guide.step]);

  React.useEffect(() => {
    if (!s.arrival) return;
    const t = window.setTimeout(() => s.setArrival(null), 6000);
    return () => window.clearTimeout(t);
  }, [s.arrival, s]);

  React.useEffect(() => {
    if (!s.toast) return;
    const t = window.setTimeout(() => s.setToast(null), 5200);
    return () => window.clearTimeout(t);
  }, [s.toast, s]);

  const onMenu = (a: MenuAction) => {
    switch (a) {
      case 'about': setAbout(true); break;
      case 'settings': goto({ name: 'settings' }); break;
      case 'plans': goto({ name: 'plans' }); break;
      case 'finder': open('finder'); break;
      case 'onboarding': s.stopGuide(); open('mula'); s.setPhase('onboarding'); break;
      case 'home': goto({ name: 'home' }); break;
      case 'declutter': goto({ name: 'declutter' }); break;
      case 'cleanup': goto({ name: 'cleanup' }); break;
      case 'search': setSpot(true); break;
      case 'guide': open('mula'); s.startGuide(); break;
      case 'close': if (active) close(active); break;
      case 'minimize': if (active) patch(active, { min: true }); break;
      case 'zoom': if (active) patch(active, { zoomed: !wins.find(w => w.id === active)?.zoomed }); break;
      case 'quit': close('mula'); break;
    }
  };

  const previewFor = (id: WinId) => (preview && preview.where === id ? preview.entry : null);

  return (
    <MotionContext.Provider value={s.reduced}>
      <Desktop
        windows={wins}
        activeId={active}
        trayBadge={s.reviewCount}
        appName="Mula"
        onSearch={() => setSpot(true)}
        onActivate={setActive}
        onClose={close}
        onMinimize={id => patch(id, { min: true })}
        onZoom={id => patch(id, { zoomed: !wins.find(w => w.id === id)?.zoomed })}
        onMove={(id, x, y) => patch(id, { x, y })}
        onDockActivate={id => {
          if (id === 'trash') { showFolder('Trash'); return; }
          if (id === 'finder') { open('finder'); return; }
          open('mula');
        }}
        onMenu={onMenu}
        renderWindow={id =>
          id === 'mula' ? (
            launching ? (
              <Launch onDone={endBoot} reduced={s.reduced} />
            ) : (
              <MulaApp
                screen={screen}
                onScreen={goto}
                onSearch={() => setSpot(true)}
                onReveal={reveal}
                onOpenFolder={path => showFolder(path)}
                preview={previewFor('mula')}
                onPreview={entry => setPreview({ entry, where: 'mula' })}
                onClosePreview={() => setPreview(null)}
              />
            )
          ) : (
            <>
              <Finder
                folder={folder}
                onFolder={setFolder}
                selectedId={selected}
                onSelect={setSelected}
                onPreview={entry => setPreview({ entry, where: 'finder' })}
                onOpen={fileId => goto({ name: 'context', fileId })}
              />
              {previewFor('finder') && <Preview entry={previewFor('finder')!} onClose={() => setPreview(null)} />}
            </>
          )
        }
      >
        {s.arrival && (
          <ArrivalPill
            origin={s.arrival.origin}
            name={s.arrival.name}
            onReview={() => {
              const entry = s.entries.find(e => e.id === s.arrival?.id);
              if (entry) reveal(entry);
              s.setArrival(null);
            }}
            onClose={() => s.setArrival(null)}
          />
        )}
        {s.toast && (
          <Toast
            title={s.toast.title}
            body={s.toast.body}
            onUndo={s.toast.onUndo ? () => s.toast?.onUndo?.() : undefined}
            onClose={() => s.setToast(null)}
          />
        )}
        {spot && (
          <Spotlight
            onClose={() => setSpot(false)}
            onOpen={fileId => { setSpot(false); goto({ name: 'context', fileId }); }}
            onReveal={fileId => {
              setSpot(false);
              const entry = s.entries.find(e => e.id === fileId);
              if (entry) reveal(entry);
            }}
          />
        )}

        {about && (
          <div className="app-scrim about-scrim scrim-material" onClick={() => setAbout(false)}>
            <div className="about sheet-material" onClick={e => e.stopPropagation()}>
              <img src="/assets/app-icon.svg" alt="" className="about-mark" />
              <h2>Mula</h2>
              <p>A quiet place for what you saved. Names files from where they came from.</p>
              <div className="about-meta">
                <span>Version 1.0 (1)</span>
                <span>Built for BA 234</span>
              </div>
              <button type="button" className="btn btn-primary focus-material" onClick={() => setAbout(false)}>Close</button>
            </div>
          </div>
        )}

        {!(s.phase === 'onboarding' && wins.some(w => w.id === 'mula')) && s.guide.step !== null && (
          <Guide onGo={goto} />
        )}
      </Desktop>
    </MotionContext.Provider>
  );
}

function App() {
  return (
    <StoreProvider>
      <Shell />
    </StoreProvider>
  );
}


createRoot(document.getElementById('root')!).render(<App />);
