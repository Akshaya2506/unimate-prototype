import { ChevronLeft, Bell } from './Icons.jsx';

export default function SubHeader({ title, onBack, onBell }) {
  return (
    <header className="subhead">
      <button type="button" className="ic-btn" aria-label="Back" onClick={onBack}><ChevronLeft size={22} /></button>
      <h1>{title}</h1>
      <button type="button" className="bell" aria-label="Notifications, 1 new" onClick={onBell}><Bell size={20} /><i aria-hidden="true" /></button>
    </header>
  );
}
