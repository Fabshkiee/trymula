/* One icon family, PulsoIcon. Icons rest still (`autoAnimated={false}`) and
   only play when a success sets `play`. Menu-bar and dock art stays custom. */

import {
  ArrowRight, Broom, ChevronRight, CircleCheck, CreditCard, FilePenLine, FileText,
  Folder, FolderOpen, HardDrive, House, Lock, MoveRight, Search, Settings, Sparkles,
  Trash, Undo2, X, Clock
} from 'pulsoicon-react';

const ICONS = {
  home: House,
  search: Search,
  declutter: FilePenLine,
  cleanup: Broom,
  trash: Trash,
  settings: Settings,
  folder: Folder,
  folderOpen: FolderOpen,
  check: CircleCheck,
  chevron: ChevronRight,
  undo: Undo2,
  lock: Lock,
  close: X,
  arrow: ArrowRight,
  sparkle: Sparkles,
  file: FileText,
  storage: HardDrive,
  card: CreditCard,
  move: MoveRight,
  clock: Clock
} as const;

export type IconName = keyof typeof ICONS;

export function Icon({
  name,
  size = 16,
  strokeWidth = 1.7,
  play,
  className
}: {
  name: IconName;
  size?: number;
  strokeWidth?: number;
  play?: boolean;
  className?: string;
}) {
  const Glyph = ICONS[name];
  return (
    <Glyph
      size={size}
      strokeWidth={strokeWidth}
      autoAnimated={false}
      play={play}
      className={className}
      aria-hidden="true"
    />
  );
}
