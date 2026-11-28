import React from 'react';
import { motion } from 'motion/react';
import { useStore, type Role } from '../state';
import { FolderPicker, KeyHint, SourceTile, useDur } from '../components';
import { categoryList, onboardingFile } from '../data/files';
import { Icon } from './icons';

const ROLES: { id: Role; name: string; note: string }[] = [
  { id: 'student', name: 'Student', note: 'Class material goes to School & courses' },
  { id: 'office', name: 'Office & admin', note: 'Reports and receipts get their own folders' },
  { id: 'freelance', name: 'Freelancer', note: 'Client work stays apart from invoices' },
  { id: 'general', name: 'General', note: 'Files sorted by what they are' }
];

const NAMING = [
  'Meeting_Notes_Oct12.pdf',
  'notes-from-slack-oct12.pdf',
  '2026-10-12 Meeting Notes.pdf',
  'Meeting Notes (from Slack).pdf'
];

const TOTAL = 5;

export function Onboarding({ onDone }: { onDone: () => void }) {
  const s = useStore();
  const [step, setStep] = React.useState(0);
  const d = useDur(220);

  const next = () => {
    if (step === TOTAL - 1) {
      s.learn(s.naming);
      onDone();
      return;
    }
    setStep(step + 1);
  };

  return (
    <div className="onboard">
      <div className="ob-scene" aria-hidden="true">
        <span className="ob-grid" />
        <span className="ob-stub one">
          <i className="ob-stub-tag">PDF</i>
          <i className="ob-stub-lines" />
        </span>
        <span className="ob-stub two">
          <i className="ob-stub-tag">Gmail</i>
          <i className="ob-stub-lines" />
        </span>
        <span className="ob-stub three">
          <i className="ob-stub-tag">Slack</i>
          <i className="ob-stub-lines" />
        </span>
        <span className="ob-stub four">
          <i className="ob-stub-tag">XLSX</i>
          <i className="ob-stub-lines" />
        </span>
        <span className="ob-stamp a" />
        <span className="ob-stamp b" />
        <span className="ob-stamp c" />
        <span className="ob-pill p1">Downloads</span>
        <span className="ob-pill p2">Invoices</span>
        <span className="ob-pill p3">Reports</span>
      </div>

      <div className="ob-body">
        <motion.div
          className="ob-step"
          key={step}
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: d, ease: [0.2, 0, 0, 1] }}
        >
          {step === 0 && (
            <>
              <img src="/assets/app-icon.svg" alt="" className="ob-mark" />
              <span className="ob-kicker">Welcome to Mula</span>
              <h1>A quiet place for what you saved.</h1>
              <p className="ob-lede">
                Mula reads where a file came from and gives it a name you recognise. Your folders stay yours.
              </p>
              <div className="ob-trust">
                <span><Icon name="lock" size={14} />Everything stays on this Mac</span>
              </div>
            </>
          )}

          {step === 1 && (
            <>
              <span className="ob-kicker">Step 2 of 5</span>
              <h1>How do you use this Mac?</h1>
              <p className="ob-lede">This decides which folder Mula suggests first. You can change it later.</p>
              <div className="role-grid">
                {ROLES.map(r => (
                  <button
                    key={r.id}
                    type="button"
                    className={`role focus-material${s.role === r.id ? ' on selection-material' : ''}`}
                    onClick={() => s.setRole(r.id)}
                  >
                    <span className="role-dot" />
                    <span className="role-name">{r.name}</span>
                    <span className="role-note">{r.note}</span>
                  </button>
                ))}
              </div>
            </>
          )}

          {step === 2 && (
            <>
              <span className="ob-kicker">Step 3 of 5</span>
              <h1>Downloads stays the inbox.</h1>
              <p className="ob-lede">
                Mula reads Downloads, Desktop and Documents. Files move into folders inside Documents. Nothing is copied.
              </p>
              <div className="ob-watch">
                {s.watching.map(w => (
                  <span className="ob-watch-chip" key={w}>
                    <Icon name="folder" size={14} />{w}
                  </span>
                ))}
              </div>
              <div className="watch-box">
                {categoryList.filter(c => c.id !== 'installers').map(c => (
                  <div className="watch-row" key={c.id}>
                    <span className="watch-from">{c.name}</span>
                    <span className="watch-thread" />
                    <FolderPicker value={s.destinations[c.id]} onChange={p => s.setDestination(c.id, p)} />
                  </div>
                ))}
                <div className="watch-row watch-note">
                  <span className="watch-muted">Installers are not moved. They wait in Cleanup.</span>
                </div>
              </div>
            </>
          )}

          {step === 3 && (
            <>
              <span className="ob-kicker">Step 4 of 5</span>
              <h1>How would you rename this file?</h1>
              <p className="ob-lede">Here is the whole story. Type the name you would use, and Mula applies that style to similar files.</p>

              <div className="ob-context">
                <div className="ob-context-head">
                  <span className="ob-junk mono">{onboardingFile.junk}</span>
                  <span className="ob-source"><SourceTile source="slack" size={15} />{onboardingFile.origin}</span>
                </div>
                <div className="ob-message">
                  <span className="ob-sender">{onboardingFile.sender} · {onboardingFile.time}</span>
                  <p>{onboardingFile.snippet}</p>
                  <span className="ob-attach"><Icon name="file" size={12} />{onboardingFile.junk} · {onboardingFile.size}</span>
                </div>
                <label className="ob-name">
                  <span>Your name</span>
                  <input
                    value={s.naming}
                    onChange={e => s.setNaming(e.target.value)}
                    spellCheck={false}
                    className="mono"
                    aria-label="Your name for this file"
                  />
                </label>
                <div className="name-grid">
                  {NAMING.map(n => (
                    <button
                      key={n}
                      type="button"
                      className={`name-option focus-material${s.naming === n ? ' on selection-material' : ''}`}
                      onClick={() => s.setNaming(n)}
                    >
                      <span className="name-dot" />
                      <span className="mono">{n}</span>
                    </button>
                  ))}
                </div>
                <span className="ob-learned">
                  <Icon name="sparkle" size={12} />
                  Mula will name the other 7 Slack files this way.
                </span>
              </div>
            </>
          )}

          {step === 4 && (
            <>
              <img src="/assets/app-icon.svg" alt="" className="ob-mark small" />
              <span className="ob-kicker">Step 5 of 5</span>
              <h1>You&apos;re set.</h1>
              <p className="ob-lede">The backlog in Downloads is where the first review happens.</p>
              <div className="ob-summary">
                <span><Icon name="check" size={14} />3 folders watched</span>
                <span><Icon name="check" size={14} />4 destinations ready</span>
                <span><Icon name="check" size={14} />0 files moved yet</span>
              </div>
              <div className="ob-hotkey">
                <KeyHint>⌘ K</KeyHint>
                <span>summons search from anywhere</span>
              </div>
            </>
          )}
        </motion.div>
      </div>

      <footer className="onboard-foot">
        <span className="ob-perf" aria-hidden="true">
          {Array.from({ length: TOTAL }).map((_, i) => (
            <i key={i} className={i <= step ? 'on' : ''} />
          ))}
        </span>
        <span className="ob-step-label">{step + 1} of {TOTAL}</span>
        <div className="ob-actions">
          {step > 0 && <button type="button" className="ob-back focus-material" onClick={() => setStep(step - 1)}>Back</button>}
          <button type="button" className="btn btn-primary focus-material" onClick={next}>
            {step === TOTAL - 1 ? 'Start organizing' : 'Continue'}
          </button>
        </div>
      </footer>
    </div>
  );
}
