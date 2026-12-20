import { Sparkles, CheckCircle, Circle } from '../components/Icons.jsx';
import Ic from '../components/Ic.jsx';
import { CONTACTS, TIPS } from '../data.js';

export default function Guidance({ checklist, onToggle }) {
  const done = checklist.filter((c) => c.done).length;
  const pct = Math.round((done / checklist.length) * 100);
  return (
    <div className="guide">
      <section className="journey">
        <span className="j-ic"><Sparkles size={24} /></span>
        <p className="j-eye">Your Journey</p>
        <b className="j-pct">{pct}%</b>
        <p>{done} of {checklist.length} steps complete</p>
        <div className="bar" role="progressbar" aria-valuemin={0} aria-valuemax={100} aria-valuenow={pct} aria-label="Adaptation progress"><i style={{ width: pct + '%' }} /></div>
        <p className="j-note">{pct === 100 ? 'All done. You’ve settled in!' : "You're making great progress! Keep going."}</p>
      </section>

      <p className="caps">Your adaptation checklist</p>
      <div className="check">
        {checklist.map((c) => (
          <button key={c.id} type="button" className={'ck' + (c.done ? ' done' : '')} aria-pressed={c.done} onClick={() => onToggle(c.id)}>
            {c.done ? <CheckCircle size={22} /> : <Circle size={22} />}
            <span><b>{c.title}</b><small>{c.when}</small></span>
          </button>
        ))}
      </div>

      <p className="caps">Important contacts</p>
      <div className="contacts">
        {CONTACTS.map((c) => (
          <a key={c.id} className={'contact ' + c.tone} href={'tel:' + c.number}>
            <span className="ct-h"><span className={'ct-ic ' + c.tone}><Ic name={c.icon} size={18} /></span>{c.title}</span>
            <b>{c.number}</b>
            <small>{c.note}</small>
          </a>
        ))}
      </div>

      <p className="caps">Settling in tips</p>
      <div className="tips">
        {TIPS.map((t) => (
          <div key={t.id} className={'tip ' + t.tone}><b><span aria-hidden="true">{t.icon}</span> {t.title}</b><p>{t.text}</p></div>
        ))}
      </div>
    </div>
  );
}
