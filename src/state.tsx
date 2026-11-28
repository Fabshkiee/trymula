import React from 'react';
import {
  CATEGORY_PATHS, INDEXED_TOTAL, INDEXED_WITH_ORIGIN, seedEntries,
  type CategoryId, type Entry, type FolderId, type PlanId, type SourceKey
} from './data/files';

export type Phase = 'onboarding' | 'activate' | 'app';
export type Role = 'student' | 'office' | 'freelance' | 'general';
export type Decision = 'approved' | 'kept' | 'skipped';
export type ToastData = { title: string; body: string; onUndo?: () => void };
export type Arrival = { id: string; name: string; origin: string };

type Guide = { on: boolean; step: number | null };

type Store = {
  entries: Entry[];
  trash: Entry[];
  phase: Phase;
  role: Role;
  naming: string;
  learned: string | null;
  licensed: boolean;
  plan: PlanId;
  applied: boolean;
  decisions: Record<string, Decision>;
  destinations: Record<CategoryId, string>;
  guide: Guide;
  toast: ToastData | null;
  arrival: Arrival | null;
  reduced: boolean;
  watching: FolderId[];

  cleanup: Entry[];
  queue: Entry[];
  unclear: Entry[];
  reviewCount: number;
  filedToday: Entry[];
  withOrigin: number;
  total: number;

  setPhase: (p: Phase) => void;
  setRole: (r: Role) => void;
  setNaming: (n: string) => void;
  learn: (n: string) => void;
  setLicensed: (v: boolean) => void;
  setPlan: (p: PlanId) => void;
  setToast: (t: ToastData | null) => void;
  setArrival: (a: Arrival | null) => void;
  setDestination: (category: CategoryId, path: string) => void;
  rename: (id: string, name: string) => void;
  moveTo: (id: string, path: string) => void;
  decide: (id: string, d: Decision) => void;
  undecide: (id: string) => void;
  approveAllSafe: () => void;
  applyApproved: () => void;
  fileOne: (id: string) => void;
  undoEntry: (id: string) => void;
  trashEntries: (ids: string[]) => void;
  restoreTrash: (id: string) => void;
  emptyTrash: () => void;
  startDownload: () => void;
  finishDownload: () => void;
  startGuide: () => void;
  stopGuide: () => void;
  setGuideStep: (n: number) => void;
  setGuideEnabled: (v: boolean) => void;
};

const Ctx = React.createContext<Store | null>(null);

const TIMES = ['9:41 AM', '9:38 AM', '9:12 AM', '8:54 AM', '8:31 AM', '8:12 AM', '7:48 AM', '7:30 AM'];

export function StoreProvider({ children }: { children: React.ReactNode }) {
  const [entries, setEntries] = React.useState<Entry[]>(seedEntries);
  const [trash, setTrash] = React.useState<Entry[]>([]);
  const [phase, setPhase] = React.useState<Phase>('onboarding');
  const [role, setRole] = React.useState<Role>('office');
  const [naming, setNaming] = React.useState('Meeting_Notes_Oct12.pdf');
  const [learned, setLearned] = React.useState<string | null>(null);
  const [licensed, setLicensed] = React.useState(false);
  const [plan, setPlan] = React.useState<PlanId>('community');
  const [applied, setApplied] = React.useState(false);
  const [decisions, setDecisions] = React.useState<Record<string, Decision>>({});
  const [destinations, setDestinations] = React.useState<Record<CategoryId, string>>(CATEGORY_PATHS);
  const [guide, setGuide] = React.useState<Guide>({ on: true, step: null });
  const [toast, setToast] = React.useState<ToastData | null>(null);
  const [arrival, setArrival] = React.useState<Arrival | null>(null);

  const osReduced = React.useMemo(
    () => typeof window !== 'undefined' && window.matchMedia('(prefers-reduced-motion: reduce)').matches,
    []
  );

  const cleanup = React.useMemo(
    () => entries.filter(e => e.category === 'installers' && e.folder === 'Downloads'),
    [entries]
  );
  const queue = React.useMemo(
    () => entries.filter(e => e.folder === 'Downloads' && e.category !== 'installers' && !e.incoming),
    [entries]
  );
  const unclear = React.useMemo(() => queue.filter(e => e.source === 'unknown'), [queue]);
  const filedToday = React.useMemo(() => entries.filter(e => e.recent), [entries]);

  const setDestination = (category: CategoryId, path: string) => {
    setDestinations(d => ({ ...d, [category]: path }));
    setEntries(list => list.map(e => (e.category === category && !e.filedAt ? { ...e, destination: path } : e)));
  };

  const rename = (id: string, name: string) => {
    setEntries(list => list.map(e => (e.id === id ? { ...e, name } : e)));
  };

  const moveTo = (id: string, path: string) => {
    setEntries(list => list.map(e => (e.id === id ? { ...e, destination: path } : e)));
  };

  const decide = (id: string, d: Decision) => {
    setDecisions(prev => ({ ...prev, [id]: d }));
  };

  const undecide = (id: string) => {
    setEntries(list =>
      list.map(e => (e.id === id && e.was ? { ...e, name: e.was, was: undefined } : e))
    );
    setDecisions(prev => {
      const next = { ...prev };
      delete next[id];
      return next;
    });
  };

  const approveAllSafe = () => {
    setEntries(list =>
      list.map(e =>
        e.folder === 'Downloads' && e.category !== 'installers' && !e.incoming && e.source !== 'unknown' && e.suggestion
          ? { ...e, was: e.was ?? e.name, name: e.suggestion }
          : e
      )
    );
    setDecisions(prev => {
      const next = { ...prev };
      for (const e of queue) {
        if (e.source !== 'unknown' && e.suggestion) next[e.id] = 'approved';
      }
      return next;
    });
  };

  const applyApproved = () => {
    const approved = entries.filter(e => decisions[e.id] === 'approved' && e.name.trim());
    if (approved.length === 0) {
      setToast({ title: 'Nothing approved yet', body: 'Approve at least one file, then file it.' });
      return;
    }
    const snapshot = { entries, decisions, applied };
    const folders = new Set(approved.map(e => e.destination));
    let i = 0;
    setEntries(list =>
      list.map(e => {
        if (decisions[e.id] !== 'approved' || !e.name.trim()) return e;
        const filedAt = TIMES[Math.min(i++, TIMES.length - 1)];
        return {
          ...e,
          was: e.was ?? e.name,
          folder: e.destination,
          filedAt,
          recent: true
        };
      })
    );
    setDecisions({});
    setApplied(true);
    setToast({
      title: `${approved.length} ${approved.length === 1 ? 'file' : 'files'} filed`,
      body: `${folders.size} ${folders.size === 1 ? 'folder' : 'folders'} · names from their origin`,
      onUndo: () => {
        setEntries(snapshot.entries);
        setDecisions(snapshot.decisions);
        setApplied(snapshot.applied);
        setToast(null);
      }
    });
  };

  const fileOne = (id: string) => {
    setEntries(list =>
      list.map(e =>
        e.id === id && e.name.trim()
          ? { ...e, was: e.was ?? e.name, folder: e.destination, filedAt: TIMES[0], recent: true }
          : e
      )
    );
    setApplied(true);
    setArrival(null);
  };

  const undoEntry = (id: string) => {
    setEntries(list =>
      list.map(e => {
        if (e.id !== id) return e;
        return { ...e, name: e.was ?? e.name, was: undefined, folder: 'Downloads', filedAt: undefined, recent: false };
      })
    );
  };

  const trashEntries = (ids: string[]) => {
    if (ids.length === 0) return;
    const removed = entries.filter(e => ids.includes(e.id));
    const snapshot = entries;
    setEntries(list => list.filter(e => !ids.includes(e.id)));
    setTrash(t => [...removed, ...t]);
    setToast({
      title: `${removed.length} ${removed.length === 1 ? 'file' : 'files'} moved to Trash`,
      body: 'You can put them back from Trash in the dock.',
      onUndo: () => {
        setEntries(snapshot);
        setTrash(t => t.filter(x => !ids.includes(x.id)));
        setToast(null);
      }
    });
  };

  const restoreTrash = (id: string) => {
    const item = trash.find(e => e.id === id);
    if (!item) return;
    setTrash(t => t.filter(e => e.id !== id));
    setEntries(list => [...list, item]);
  };

  const emptyTrash = () => {
    if (trash.length === 0) return;
    const snapshot = trash;
    setTrash([]);
    setToast({
      title: 'Trash emptied',
      body: `${snapshot.length} ${snapshot.length === 1 ? 'file' : 'files'} gone`,
      onUndo: () => {
        setTrash(snapshot);
        setToast(null);
      }
    });
  };

  const startDownload = () => {
    setEntries(list => [
      {
        id: 'dl',
        name: 'Document(1).pdf',
        source: 'gmail' as SourceKey,
        origin: 'Gmail',
        minutesAgo: 0,
        size: '284 KB',
        folder: 'Downloads',
        category: 'invoices' as CategoryId,
        suggestion: 'Invoice_Pixelwork_Nov.pdf',
        destination: destinations.invoices,
        snippet: 'Invoice 0043 · Pixelwork Studio · due 14 December. Billed for the November design retainer.',
        incoming: true
      },
      ...list.filter(e => e.id !== 'dl')
    ]);
  };

  const finishDownload = () => {
    setEntries(list =>
      list.map(e =>
        e.id === 'dl'
          ? {
              ...e,
              was: 'Document(1).pdf',
              name: 'Invoice_Pixelwork_Nov.pdf',
              folder: destinations.invoices,
              incoming: false,
              filedAt: '9:41 AM',
              recent: true
            }
          : e
      )
    );
    setArrival({ id: 'dl', name: 'Invoice_Pixelwork_Nov.pdf', origin: 'Gmail' });
  };

  const startGuide = () => setGuide(g => ({ ...g, step: 0 }));
  const stopGuide = () => setGuide(g => ({ ...g, step: null }));
  const setGuideStep = (n: number) => setGuide(g => ({ ...g, step: n }));
  const setGuideEnabled = (v: boolean) => setGuide(g => ({ on: v, step: v ? g.step : null }));

  const value: Store = {
    entries, trash, phase, role, naming, learned, licensed, plan, applied, decisions,
    destinations, guide, toast, arrival, reduced: osReduced, watching: ['Downloads', 'Desktop', 'Documents'],
    cleanup, queue, unclear, reviewCount: cleanup.length, filedToday,
    withOrigin: INDEXED_WITH_ORIGIN,
    total: INDEXED_TOTAL,
    setPhase, setRole, setNaming, learn: setLearned, setLicensed, setPlan, setToast, setArrival,
    setDestination, rename, moveTo, decide, undecide, approveAllSafe, applyApproved, fileOne, undoEntry,
    trashEntries, restoreTrash, emptyTrash, startDownload, finishDownload,
    startGuide, stopGuide, setGuideStep, setGuideEnabled
  };

  return <Ctx.Provider value={value}>{children}</Ctx.Provider>;
}

export function useStore() {
  const v = React.useContext(Ctx);
  if (!v) throw new Error('StoreProvider missing');
  return v;
}
