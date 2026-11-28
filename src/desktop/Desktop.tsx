import React from 'react';
import './desktop.css';
import { AppleGlyph, BatteryGlyph, ControlCenterGlyph, FinderIcon, SearchGlyph, TrashIcon, WifiGlyph } from './icons';
import { LoopGlyph } from '../brand/Logo';
import type { DesktopProps, MenuAction, WinId, WinState } from './types';

/* ------------------------------------------------------------------ menus */

type Row = { id: string; label: string; key?: string; action?: MenuAction; disabled?: boolean };
type MenuDef = { id: string; label: string; strong?: boolean; rows: Row[] };

function menus(appName: string): MenuDef[] {
  return [
    {
      id: 'apple',
      label: 'apple',
      rows: [
        { id: 'about', label: 'About This Mac', action: 'about' },
        { id: 'rule', label: '' },
        { id: 'set', label: 'System Settings…', action: 'settings' }
      ]
    },
    {
      id: 'app',
      label: appName,
      strong: true,
      rows: [
        { id: 'about-mula', label: `About ${appName}`, action: 'about' },
        { id: 'rule-a', label: '' },
        { id: 'prefs', label: 'Settings…', key: '⌘,', action: 'settings' },
        { id: 'setup', label: 'Replay setup', action: 'onboarding' },
        { id: 'rule-b', label: '' },
        { id: 'quit', label: `Quit ${appName}`, key: '⌘Q', action: 'quit' }
      ]
    },
    {
      id: 'file',
      label: 'File',
      rows: [
        { id: 'close', label: 'Close window', key: '⌘W', action: 'close' },
        { id: 'finder', label: 'Open Downloads', action: 'finder' },
        { id: 'cleanup', label: 'Review cleanup', action: 'cleanup' }
      ]
    },
    {
      id: 'view',
      label: 'View',
      rows: [
        { id: 'search', label: 'Search files…', key: '⌘K', action: 'search' },
        { id: 'home', label: 'Home', action: 'home' },
        { id: 'declutter', label: 'Declutter', action: 'declutter' },
        { id: 'plans', label: 'Plans', action: 'plans' }
      ]
    },
    {
      id: 'window',
      label: 'Window',
      rows: [
        { id: 'min', label: 'Minimise', key: '⌘M', action: 'minimize' },
        { id: 'zoom', label: 'Zoom', action: 'zoom' },
        { id: 'rule-w', label: '' },
        { id: 'w-mula', label: 'Mula', action: 'home' },
        { id: 'w-finder', label: 'Downloads', action: 'finder' }
      ]
    },
    {
      id: 'help',
      label: 'Help',
      rows: [
        { id: 'guide', label: 'Show guide', action: 'guide' },
        { id: 'help-mula', label: `${appName} help`, action: 'about' }
      ]
    }
  ];
}

/* ---------------------------------------------------------------- menu bar */

function MenuBar({ appName, trayBadge, onSearch, onMenu }: { appName: string; trayBadge: number; onSearch: () => void; onMenu: (a: MenuAction) => void }) {
  const [open, setOpen] = React.useState<string | null>(null);
  const [clock, setClock] = React.useState(() => new Date());
  const defs = menus(appName);

  React.useEffect(() => {
    const t = window.setInterval(() => setClock(new Date()), 20000);
    return () => window.clearInterval(t);
  }, []);

  React.useEffect(() => {
    if (!open) return;
    const close = () => setOpen(null);
    const esc = (e: KeyboardEvent) => e.key === 'Escape' && setOpen(null);
    window.addEventListener('pointerdown', close);
    window.addEventListener('keydown', esc);
    return () => {
      window.removeEventListener('pointerdown', close);
      window.removeEventListener('keydown', esc);
    };
  }, [open]);

  const time = clock.toLocaleTimeString('en-US', { hour: 'numeric', minute: '2-digit' });
  const day = clock.toLocaleDateString('en-US', { weekday: 'short' });

  const run = (action?: MenuAction) => {
    setOpen(null);
    if (action) onMenu(action);
  };

  return (
    <div className="mb menubar-material" onPointerDown={e => e.stopPropagation()}>
      <div className="mb-left">
        {defs.map(d => (
          <span key={d.id} style={{ position: 'relative' }}>
            <button
              type="button"
              className={`mb-item${d.strong ? ' strong' : ''}${open === d.id ? ' open' : ''}${d.id === 'apple' ? ' icon' : ''}`}
              onPointerDown={e => { e.stopPropagation(); setOpen(open === d.id ? null : d.id); }}
              onClick={e => { if (e.detail === 0) setOpen(open === d.id ? null : d.id); }}
              onPointerEnter={() => open && open !== d.id && setOpen(d.id)}
            >
              {d.id === 'apple' ? <AppleGlyph /> : d.label}
            </button>
            {open === d.id && (
              <div className="mb-menu popover-material" style={{ left: 0 }}>
                {d.rows.map(r =>
                  r.id.startsWith('rule') ? (
                    <div className="mb-menu-rule" key={`${d.id}-${r.id}`} />
                  ) : (
                    <button type="button" className="mb-menu-row" key={`${d.id}-${r.id}`} disabled={r.disabled} onClick={() => run(r.action)}>
                      <span>{r.label}</span>
                      {r.key && <span className="key">{r.key}</span>}
                    </button>
                  )
                )}
              </div>
            )}
          </span>
        ))}
      </div>

      <div className="mb-right">
        <span className="mb-item icon" aria-hidden="true"><WifiGlyph /></span>
        <span className="mb-item icon" aria-hidden="true"><BatteryGlyph /></span>
        <button type="button" className="mb-item icon" onClick={onSearch} aria-label="Search">
          <SearchGlyph />
        </button>
        <button type="button" className="mb-item icon" onClick={() => setOpen(open === 'cc' ? null : 'cc')} aria-label="Control centre">
          <ControlCenterGlyph />
        </button>
        <span style={{ position: 'relative' }}>
          <button
            type="button"
            className="mb-clock"
            onPointerDown={e => { e.stopPropagation(); setOpen(open === 'tray' ? null : 'tray'); }}
            onClick={e => { if (e.detail === 0) setOpen(open === 'tray' ? null : 'tray'); }}
          >
            {day} {time}
          </button>
          {open === 'tray' && (
            <div className="mb-menu popover-material" style={{ right: 0, left: 'auto' }}>
              {[
                { label: 'Search files…', key: '⌘K', action: 'search' as MenuAction },
                { label: 'Open Mula', action: 'home' as MenuAction },
                { label: `Review ${trayBadge} ${trayBadge === 1 ? 'file' : 'files'} for cleanup`, action: 'cleanup' as MenuAction },
                { label: 'Show guide', action: 'guide' as MenuAction },
                { label: 'Settings…', action: 'settings' as MenuAction },
                { label: 'Quit Mula', key: '⌘Q', action: 'quit' as MenuAction }
              ].map(r => (
                <button type="button" className="mb-menu-row" key={r.label} onClick={() => run(r.action)}>
                  <span>{r.label}</span>
                  {r.key && <span className="key">{r.key}</span>}
                </button>
              ))}
            </div>
          )}
          {open === 'cc' && (
            <div className="mb-menu popover-material" style={{ right: 0, left: 'auto', minWidth: 176 }}>
              <button type="button" className="mb-menu-row" onClick={() => setOpen(null)}>
                <span>Wi-Fi</span><span className="key">Office</span>
              </button>
              <button type="button" className="mb-menu-row" onClick={() => setOpen(null)}>
                <span>Bluetooth</span><span className="key">On</span>
              </button>
              <div className="mb-menu-rule" />
              <button type="button" className="mb-menu-row" onClick={() => { setOpen(null); onSearch(); }}>
                <span>Search</span><span className="key">⌘K</span>
              </button>
            </div>
          )}
        </span>
        <span style={{ position: 'relative' }}>
          <button
            type="button"
            className={`mb-item icon${open === 'mula' ? ' open' : ''}`}
            onClick={() => setOpen(open === 'mula' ? null : 'mula')}
            aria-label="Mula menu"
            title="Mula"
          >
            <LoopGlyph size={16} />
            {trayBadge > 0 && <span className="badge">{trayBadge}</span>}
          </button>
          {open === 'mula' && (
            <div className="mb-menu popover-material" style={{ right: 0, left: 'auto', minWidth: 196 }}>
              <button type="button" className="mb-menu-row" onClick={() => run('home')}>
                <span>Open Mula</span>
              </button>
              <button type="button" className="mb-menu-row" onClick={() => run('search')}>
                <span>Search files…</span><span className="key">⌘K</span>
              </button>
              <button type="button" className="mb-menu-row" onClick={() => run('cleanup')}>
                <span>Review {trayBadge} {trayBadge === 1 ? 'file' : 'files'}</span>
              </button>
              <div className="mb-menu-rule" />
              <button type="button" className="mb-menu-row" onClick={() => run('settings')}>
                <span>Settings…</span><span className="key">⌘,</span>
              </button>
              <button type="button" className="mb-menu-row" onClick={() => run('guide')}>
                <span>Show guide</span>
              </button>
              <div className="mb-menu-rule" />
              <button type="button" className="mb-menu-row" onClick={() => run('quit')}>
                <span>Quit Mula</span><span className="key">⌘Q</span>
              </button>
            </div>
          )}
        </span>
      </div>
    </div>
  );
}

/* -------------------------------------------------------------------- dock */

const DOCK: { id: WinId | 'trash' | 'divider'; label: string; guide?: string }[] = [
  { id: 'finder', label: 'Finder', guide: 'dock-finder' },
  { id: 'mula', label: 'Mula', guide: 'dock-mula' },
  { id: 'divider', label: '' },
  { id: 'trash', label: 'Trash' }
];

function Dock({ running, onDockActivate }: { running: WinId[]; onDockActivate: (id: WinId | 'trash') => void }) {
  const [scales, setScales] = React.useState<number[]>(DOCK.map(() => 1));
  const [tip, setTip] = React.useState<string | null>(null);
  const [bump, setBump] = React.useState<string | null>(null);
  const ref = React.useRef<HTMLDivElement>(null);

  const move = (e: React.PointerEvent) => {
    const root = ref.current;
    if (!root) return;
    const items = Array.from(root.querySelectorAll<HTMLElement>('.dock-item'));
    setScales(
      items.map(el => {
        const r = el.getBoundingClientRect();
        const d = Math.abs(e.clientX - (r.left + r.width / 2));
        const f = Math.max(0, 1 - d / 150);
        return 1 + 0.46 * Math.pow(f, 1.7);
      })
    );
  };

  const reset = () => { setScales(DOCK.map(() => 1)); setTip(null); };

  const activate = (id: WinId | 'trash') => {
    setBump(id);
    onDockActivate(id);
    window.setTimeout(() => setBump(null), 320);
  };

  return (
    <div className="dock-wrap">
      <div className="dock dock-material" ref={ref} onPointerMove={move} onPointerLeave={reset}>
        {DOCK.map((item, i) => {
          if (item.id === 'divider') return <div className="dock-divider" key={`d${i}`} />;
          const order = DOCK.filter(d => d.id !== 'divider').findIndex(d => d.id === item.id);
          const scale = scales[order] ?? 1;
          const isRunning = item.id !== 'trash' && running.includes(item.id as WinId);
          return (
            <button
              type="button"
              key={item.id}
              data-guide={item.guide}
              className={`dock-item${isRunning ? ' running' : ''}${bump === item.id ? ' bump' : ''}`}
              style={{ transform: `translateY(${-(scale - 1) * 20}px) scale(${scale})` }}
              onPointerEnter={() => setTip(item.label)}
              onClick={() => activate(item.id as WinId | 'trash')}
              aria-label={item.label}
            >
              <span className="art app-icon-material">
                {item.id === 'finder' && <FinderIcon />}
                {item.id === 'trash' && <TrashIcon />}
                {item.id === 'mula' && <img src="/assets/app-icon.svg" alt="" data-app-icon />}
              </span>
              {tip === item.label && <span className="dock-tip popover-material">{item.label}</span>}
            </button>
          );
        })}
      </div>
    </div>
  );
}

/* ----------------------------------------------------------------- windows */

function WindowFrame({
  win, active, onActivate, onClose, onMinimize, onZoom, onMove, children
}: {
  win: WinState;
  active: boolean;
  onActivate: () => void;
  onClose: () => void;
  onMinimize: () => void;
  onZoom: () => void;
  onMove: (x: number, y: number) => void;
  children: React.ReactNode;
}) {
  const drag = React.useRef<{ dx: number; dy: number } | null>(null);

  const down = (e: React.PointerEvent) => {
    if ((e.target as HTMLElement).closest('.traffic')) return;
    onActivate();
    drag.current = { dx: e.clientX - win.x, dy: e.clientY - win.y };
    try {
      (e.currentTarget as HTMLElement).setPointerCapture(e.pointerId);
    } catch {
      /* synthetic or already-released pointer */
    }
  };
  const move = (e: React.PointerEvent) => {
    if (!drag.current) return;
    onMove(
      Math.max(-win.w + 120, Math.min(window.innerWidth - 120, e.clientX - drag.current.dx)),
      Math.max(0, e.clientY - drag.current.dy)
    );
  };
  const up = () => { drag.current = null; };

  return (
    <section
      className={`win win-material${active ? '' : ' inactive'}${win.min ? ' min' : ''}${win.zoomed ? ' zoomed' : ''}`}
      style={{ left: win.x, top: win.y, width: win.w, height: win.h, zIndex: active ? 40 : 20 }}
      onPointerDown={onActivate}
      aria-hidden={win.min}
    >
      <header
        className={`win-titlebar titlebar-material${active ? '' : ' inactive'} traffic-host`}
        onPointerDown={down}
        onPointerMove={move}
        onPointerUp={up}
        onDoubleClick={onZoom}
      >
        <span className="traffic">
          <button type="button" className="tl close" onClick={onClose} aria-label="Close window">×</button>
          <button type="button" className="tl min" onClick={onMinimize} aria-label="Minimise window">−</button>
          <button type="button" className="tl zoom" onClick={onZoom} aria-label="Zoom window">+</button>
        </span>
        <span className="win-title">{win.title}</span>
        <span className="spacer" />
      </header>
      <div className="win-body">{children}</div>
    </section>
  );
}

/* ----------------------------------------------------------------- desktop */

export function Desktop({
  windows, activeId, trayBadge, appName, onActivate, onClose, onMinimize, onZoom, onMove,
  onDockActivate, onMenu, onSearch, renderWindow, children
}: DesktopProps) {
  const running = windows.filter(w => w.id === 'mula' || w.id === 'finder').map(w => w.id);
  return (
    <div className="desktop wallpaper-material">
      <MenuBar appName={appName} trayBadge={trayBadge} onSearch={onSearch} onMenu={onMenu} />
      <div className="desktop-icons">
        <button type="button" className="dicon focus-material" onClick={() => onDockActivate('mula')} aria-label="Open Mula">
          <span className="art"><img src="/assets/app-icon.svg" alt="" /></span>
          <span className="lbl">Mula</span>
        </button>
      </div>
      <div className="win-layer">
        {windows.map(w => (
          <WindowFrame
            key={w.id}
            win={w}
            active={activeId === w.id}
            onActivate={() => onActivate(w.id)}
            onClose={() => onClose(w.id)}
            onMinimize={() => onMinimize(w.id)}
            onZoom={() => onZoom(w.id)}
            onMove={(x, y) => onMove(w.id, x, y)}
          >
            {renderWindow(w.id)}
          </WindowFrame>
        ))}
      </div>
      <Dock running={running} onDockActivate={onDockActivate} />
      {children}
    </div>
  );
}
