export type WinId = 'mula' | 'finder';

export type WinState = {
  id: WinId;
  title: string;
  x: number;
  y: number;
  w: number;
  h: number;
  min: boolean;
  zoomed: boolean;
};

export type Screen =
  | { name: 'onboarding' }
  | { name: 'activate' }
  | { name: 'home' }
  | { name: 'declutter' }
  | { name: 'cleanup' }
  | { name: 'settings' }
  | { name: 'plans' }
  | { name: 'context'; fileId: string };

export type MenuAction =
  | 'about'
  | 'settings'
  | 'onboarding'
  | 'home'
  | 'declutter'
  | 'cleanup'
  | 'plans'
  | 'search'
  | 'guide'
  | 'finder'
  | 'close'
  | 'minimize'
  | 'zoom'
  | 'quit';

export type DesktopProps = {
  windows: WinState[];
  activeId: WinId | null;
  trayBadge: number;
  appName: string;
  onSearch: () => void;
  onActivate: (id: WinId) => void;
  onClose: (id: WinId) => void;
  onMinimize: (id: WinId) => void;
  onZoom: (id: WinId) => void;
  onMove: (id: WinId, x: number, y: number) => void;
  onDockActivate: (id: WinId | 'trash') => void;
  onMenu: (action: MenuAction) => void;
  renderWindow: (id: WinId) => React.ReactNode;
  children?: React.ReactNode;
};
