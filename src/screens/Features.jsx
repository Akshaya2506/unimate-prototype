import { ChevronLeft } from '../components/Icons.jsx';
import Ic from '../components/Ic.jsx';
import { FEATURES } from '../data.js';

export default function Features({ onBack, onGo, onToast }) {
  return (
    <div className="features">
      <header className="fhead">
        <button type="button" className="ic-btn soft" aria-label="Back" onClick={onBack}><ChevronLeft size={18} /></button>
        <h1>All Features</h1>
      </header>
      <div className="flist">
        {FEATURES.map((f) => (
          <button key={f.id} type="button" className="fitem" onClick={() => (f.id === 'career' ? onToast('Career & Beyond isn’t in this prototype') : onGo(f.id))}>
            <span className={'chip-ic xl ' + f.tone}><Ic name={f.icon} size={22} /></span>
            {f.title}
          </button>
        ))}
      </div>
    </div>
  );
}
