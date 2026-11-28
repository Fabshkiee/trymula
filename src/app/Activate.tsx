import React from 'react';
import { useStore } from '../state';
import { Btn, TextBtn } from '../components';
import { plans } from '../data/files';
import { Icon } from './icons';

export function Activate({ onDone, onPlans, flat }: { onDone: () => void; onPlans: () => void; flat?: boolean }) {
  const s = useStore();
  const [email, setEmail] = React.useState('');
  const [key, setKey] = React.useState('');
  const [error, setError] = React.useState<string | null>(null);
  const chosen = plans.find(p => p.id === s.plan) ?? plans[0];

  const submit = () => {
    if (!email.includes('@') || key.replace(/\s/g, '').length < 8) {
      setError('Check the email and the 16-character key.');
      return;
    }
    s.setLicensed(true);
    onDone();
  };

  return (
    <div className={`activate${flat ? ' activate-flat' : ''}`}>
      <div className={`activate-card${flat ? '' : ' panel-material'}`}>
        <img src="/assets/app-icon.svg" alt="" className="activate-mark" />
        <span className="activate-plan">{chosen.name} · {chosen.price}</span>
        <h1>Activate Mula</h1>
        <p>Mula runs offline. The licence lives on this Mac, and nothing is sent anywhere.</p>
        <label className="field">
          <span>Email</span>
          <input value={email} onChange={e => setEmail(e.target.value)} placeholder="you@example.com" type="email" autoComplete="email" />
        </label>
        <label className="field">
          <span>Licence key</span>
          <input value={key} onChange={e => setKey(e.target.value)} placeholder="XXXX-XXXX-XXXX-XXXX" className="mono" />
        </label>
        {error && <span className="field-error">{error}</span>}
        <Btn variant="primary" wide onClick={submit}>Activate</Btn>
        <div className="activate-links">
          <TextBtn onClick={onPlans}>See plans</TextBtn>
          <span>·</span>
          <TextBtn onClick={onDone}>I&apos;ll activate later</TextBtn>
        </div>
        <span className="activate-note">
          <Icon name="lock" size={12} />
          One Mac, one key.
        </span>
      </div>
    </div>
  );
}
