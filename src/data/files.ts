/* The whole demo dataset. Names, origins, folders and destinations live here so
   every surface reads the same file. Nothing is generated at render time. */

export const NOW = new Date('2026-11-28T09:41:00');

export type SourceKey = 'slack' | 'gmail' | 'googledrive' | 'chrome' | 'safari' | 'notion' | 'whatsapp' | 'unknown';
export type CategoryId = 'reports' | 'invoices' | 'school' | 'installers';
export type FolderId = 'Downloads' | 'Desktop' | 'Documents';

export type Entry = {
  id: string;
  name: string;
  was?: string;
  source: SourceKey;
  origin: string;
  minutesAgo: number;
  size: string;
  folder: string;
  category: CategoryId;
  suggestion: string;
  destination: string;
  snippet: string;
  sentence?: string;
  filedAt?: string;
  recent?: boolean;
  incoming?: boolean;
};

export const categoryList: { id: CategoryId; name: string; short: string }[] = [
  { id: 'reports', name: 'Reports & drafts', short: 'Reports' },
  { id: 'invoices', name: 'Invoices & receipts', short: 'Invoices' },
  { id: 'school', name: 'School & courses', short: 'School' },
  { id: 'installers', name: 'Installers', short: 'Installers' }
];

export const CATEGORY_PATHS: Record<CategoryId, string> = {
  reports: 'Documents/Reports & drafts',
  invoices: 'Documents/Invoices & receipts',
  school: 'Documents/School & courses',
  installers: 'Documents/Installers'
};

export const DESTINATION_OPTIONS = [
  'Documents/Reports & drafts',
  'Documents/Invoices & receipts',
  'Documents/School & courses',
  'Documents/Installers'
];

export const WATCHED: FolderId[] = ['Downloads', 'Desktop', 'Documents'];

export const sourceLabels: Record<SourceKey, string> = {
  slack: 'Slack', gmail: 'Gmail', googledrive: 'Google Drive', chrome: 'Chrome',
  safari: 'Safari', notion: 'Notion', whatsapp: 'WhatsApp', unknown: 'Origin unknown'
};

export const sourceColors: Record<SourceKey, string> = {
  slack: 'var(--slack)', gmail: 'var(--gmail)', googledrive: 'var(--drive)',
  chrome: 'var(--chrome)', safari: 'var(--safari)', notion: 'var(--notion)',
  whatsapp: 'var(--whatsapp)', unknown: 'var(--ink-muted)'
};

const channels: Record<SourceKey, string> = {
  slack: 'Slack #general', gmail: 'Gmail', googledrive: 'Google Drive', chrome: 'Chrome',
  safari: 'Safari', notion: 'Notion', whatsapp: 'WhatsApp', unknown: 'Origin unknown'
};

const snippets: Record<CategoryId, string> = {
  reports: 'Q4 revenue increased 5% after the pricing change. The draft walks through the three accounts that moved and what we changed.',
  invoices: 'Invoice 0043 · Pixelwork Studio · due 14 December. Billed for the November design retainer and two extra rounds.',
  school: 'Week 7 covers standards, contrast and the difference between a preference and a principle. Reading is due Thursday.',
  installers: 'This download is an installer. Mula checks whether the app is already in Applications before suggesting anything.'
};

const installers: Record<string, string> = {
  'Zoom_Installer.pkg': 'Zoom is already installed. This installer is 48 MB.',
  'Slack_Setup.dmg': 'Slack is installed and up to date. This 85 MB disk image can go.',
  'Chrome_Setup.dmg': 'Chrome is installed and working. This installer is two months old.',
  'Project_Archive_Jun.zip': 'Nothing else on this Mac refers to this zip, and it has not been opened in eight months.',
  'app(1).dmg': 'No app claimed this download. It has been sitting here for a week.'
};

type Row = [string, string, SourceKey, CategoryId, string, number];
type FiledRow = [string, string, SourceKey, CategoryId, string, string, string];

const downloads: Row[] = [
  ['Document(1).pdf', 'Invoice_Pixelwork_Nov.pdf', 'gmail', 'invoices', '284 KB', 6],
  ['download(2).pdf', 'Wifi_Bill_Sept.pdf', 'gmail', 'invoices', '96 KB', 184],
  ['file_04.xlsx', 'Quarterly_Report_Draft.xlsx', 'googledrive', 'reports', '1.2 MB', 430],
  ['newfile.pdf', 'Syllabus_BA234.pdf', 'slack', 'school', '820 KB', 920],
  ['IMG_2026.png', 'Office_Supplies_Receipt.png', 'googledrive', 'invoices', '2.4 MB', 1400],
  ['notes_12.pdf', 'Meeting_Notes_Oct12.pdf', 'slack', 'reports', '148 KB', 1600],
  ['Untitled.docx', 'Thesis_Outline_v3.docx', 'notion', 'school', '62 KB', 1800],
  ['scan_003.pdf', 'Rent_Receipt_Oct.pdf', 'unknown', 'invoices', '310 KB', 2100],
  ['Screenshot 2026-11-24 at 10.14.22.png', 'Design_Review_Week48.png', 'slack', 'reports', '3.1 MB', 2400],
  ['file (3).csv', 'Lab_Results_Nov.csv', 'safari', 'school', '48 KB', 2600],
  ['download.pdf', 'Flight_Booking_Nov.pdf', 'safari', 'reports', '210 KB', 2900],
  ['Doc_2026_10_02.pdf', 'Course_Reader_Chapter4.pdf', 'chrome', 'school', '1.8 MB', 3100],
  ['Untitled-2.key', 'Presentation_Final.key', 'notion', 'reports', '6.4 MB', 3400],
  ['temp_export.zip', 'Brand_Assets.zip', 'googledrive', 'reports', '54 MB', 3600],
  ['form_final_v2.pdf', 'Scholarship_Form.pdf', 'chrome', 'school', '420 KB', 3900],
  ['audio_note.m4a', 'Interview_Transcript.m4a', 'whatsapp', 'reports', '9.2 MB', 4200],
  ['receipt.png', 'Receipt_Coffee_Nov.png', 'unknown', 'invoices', '180 KB', 4500],
  ['data (1).csv', 'Expense_Report_Oct.csv', 'googledrive', 'invoices', '140 KB', 4800],
  ['download (7).pdf', '', 'unknown', 'school', '—', 5200],
  ['paper.pdf', 'Research_Summary.pdf', 'safari', 'school', '740 KB', 5400],
  ['download (1).pdf', 'Team_Offsite_Notes.pdf', 'slack', 'reports', '230 KB', 6000],
  ['Untitled-4.pdf', 'Conference_Abstract.pdf', 'notion', 'school', '180 KB', 6300],
  ['file_final_final.docx', 'Client_Notes_Draft.docx', 'gmail', 'reports', '58 KB', 6800],
  ['data.csv', 'Lab_Results_Week42.csv', 'chrome', 'school', '92 KB', 7200],
  ['image.jpg', 'Headshot_Profile.jpg', 'whatsapp', 'reports', '2.2 MB', 8400],
  ['Zoom_Installer.pkg', '', 'gmail', 'installers', '48 MB', 7600],
  ['Slack_Setup.dmg', '', 'slack', 'installers', '85 MB', 9000],
  ['Chrome_Setup.dmg', '', 'chrome', 'installers', '110 MB', 11000],
  ['Project_Archive_Jun.zip', '', 'unknown', 'installers', '340 MB', 14000],
  ['app(1).dmg', '', 'safari', 'installers', '96 MB', 15000]
];

const desktop: Row[] = [
  ['Notes.txt', 'Class_Notes_Nov.txt', 'notion', 'school', '12 KB', 300],
  ['Screenshot 2026-11-27.png', 'Housing_Contract_Signed.png', 'safari', 'invoices', '1.1 MB', 620],
  ['Budget.xlsx', 'Budget_Forecast_Q4.xlsx', 'googledrive', 'reports', '220 KB', 1500],
  ['CV (1).pdf', 'CV_Draft_Final.pdf', 'chrome', 'reports', '390 KB', 2300],
  ['voice_memo.wav', 'Interview_Notes_Nov.wav', 'whatsapp', 'reports', '14 MB', 2900],
  ['Receipt_Scan.pdf', 'Insurance_Document.pdf', 'unknown', 'invoices', '780 KB', 4100]
];

const filed: FiledRow[] = [
  ['Invoice_0043.pdf', 'file_03.pdf', 'gmail', 'invoices', '112 KB', '8:12 AM', 'Documents/Invoices & receipts'],
  ['Meeting_Agenda_Dec.md', 'notes.md', 'notion', 'reports', '9 KB', '8:04 AM', 'Documents/Reports & drafts'],
  ['Lecture_Notes_W7.pdf', 'download (4).pdf', 'slack', 'school', '1.4 MB', 'Yesterday', 'Documents/School & courses'],
  ['Rent_Receipt_Sept.pdf', 'scan_001.pdf', 'unknown', 'invoices', '290 KB', 'Yesterday', 'Documents/Invoices & receipts'],
  ['Thesis_Outline_v2.docx', 'Untitled (2).docx', 'notion', 'school', '48 KB', 'Mon', 'Documents/School & courses'],
  ['Quarterly_Report_Q3.xlsx', 'file_02.xlsx', 'googledrive', 'reports', '880 KB', 'Mon', 'Documents/Reports & drafts']
];

function entry(id: string, row: Row, folder: string): Entry {
  const [name, suggestion, source, category, size, minutesAgo] = row;
  return {
    id,
    name,
    source,
    origin: channels[source],
    minutesAgo,
    size,
    folder,
    category,
    suggestion,
    destination: CATEGORY_PATHS[category],
    snippet: snippets[category],
    sentence: installers[name]
  };
}

export const seedEntries: Entry[] = [
  ...downloads.map((row, i) => entry(`d${i + 1}`, row, 'Downloads')),
  ...desktop.map((row, i) => entry(`t${i + 1}`, row, 'Desktop')),
  ...filed.map(([name, was, source, category, size, filedAt, folder], i): Entry => ({
    id: `f${i + 1}`,
    name,
    was,
    source,
    origin: channels[source],
    minutesAgo: 1440,
    size,
    folder,
    category,
    suggestion: name,
    destination: CATEGORY_PATHS[category],
    snippet: snippets[category],
    filedAt
  }))
];

export function relativeTime(minutesAgo: number): string {
  if (minutesAgo < 60) return `${minutesAgo} min ago`;
  const hours = Math.round(minutesAgo / 60);
  if (hours < 24) return `${hours} hour${hours === 1 ? '' : 's'} ago`;
  const days = Math.round(hours / 24);
  return `${days} day${days === 1 ? '' : 's'} ago`;
}

export function countByFolder(entries: Entry[]) {
  const counts: Record<string, number> = {};
  for (const e of entries) counts[e.folder] = (counts[e.folder] ?? 0) + 1;
  return counts;
}

export const plans = [
  {
    id: 'community' as const,
    name: 'Community',
    price: 'Free',
    note: 'First 500 files',
    lines: ['Names files from their origin', 'Declutter review, one file at a time', 'Cleanup suggestions you approve']
  },
  {
    id: 'standard' as const,
    name: 'Standard',
    price: '₱250',
    note: 'One Mac, one payment',
    lines: ['Unlimited files indexed', 'Search inside documents', 'Every 1.x release']
  },
  {
    id: 'pro' as const,
    name: 'Pro',
    price: '₱500',
    note: 'Two Macs, one payment',
    lines: ['Everything in Standard', 'Two Macs on one licence', 'Every 1.x release']
  },
  {
    id: 'teams' as const,
    name: 'Teams',
    price: '₱1,000',
    note: 'Three to five seats',
    lines: ['Everything in Pro', 'Shared naming rules', 'One invoice for the team']
  }
];

export type PlanId = (typeof plans)[number]['id'];

/* What Finder shows in the Kind column. */
const KINDS: [RegExp, string, string][] = [
  [/\.pdf$/i, 'PDF document', 'doc'],
  [/\.(docx?|pages|txt|md|rtf)$/i, 'Document', 'doc'],
  [/\.(xlsx?|csv|numbers)$/i, 'Spreadsheet', 'sheet'],
  [/\.(png|jpe?g|gif|webp|heic|tiff?)$/i, 'Image', 'image'],
  [/\.(zip|rar|7z|tar|gz)$/i, 'Archive', 'archive'],
  [/\.(dmg|pkg)$/i, 'Disk image', 'disk'],
  [/\.(m4a|mp3|wav|aiff?)$/i, 'Audio', 'audio'],
  [/\.(key|pptx?)$/i, 'Presentation', 'sheet'],
  [/\.(js|ts|tsx|json|css|html)$/i, 'Code', 'code']
];

export function fileKind(name: string): { label: string; tone: string; ext: string } {
  const ext = name.match(/\.([a-z0-9]+)$/i)?.[1]?.toUpperCase() ?? 'FILE';
  const hit = KINDS.find(([re]) => re.test(name));
  return { label: hit?.[1] ?? 'Document', tone: hit?.[2] ?? 'doc', ext: ext.slice(0, 4) };
}

export const INDEXED_TOTAL = 368;
export const INDEXED_WITH_ORIGIN = 312;

/* The onboarding file, shown with its full context. */
export const onboardingFile = {
  junk: 'Document(1).pdf',
  source: 'slack' as SourceKey,
  origin: 'Slack #general',
  sender: 'Dana Whitfield',
  time: 'Yesterday, 3:15 PM',
  snippet: 'Here is the revised notes doc from the October 12 planning call. I folded in the budget comment and the two open questions.',
  size: '148 KB'
};
