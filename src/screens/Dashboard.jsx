import { Grid, Zap, Trophy, Flower, CheckCircle, Circle, Clock, Briefcase, Calendar, Target, Book } from '../components/Icons.jsx';
import Ic from '../components/Ic.jsx';
import { USER, WEEK } from '../data.js';

export default function Dashboard({ points, challenges, onToggleChallenge, onGo, onToast }) {
  const toNext = Math.max(0, USER.nextLevelAt - points);
  const pct = Math.min(100, Math.round((points / USER.nextLevelAt) * 100));
  const done = challenges.filter((c) => c.done).length;
  const bonus = challenges.filter((c) => c.done).reduce((s, c) => s + c.pts, 0);

  return (
    <div className="dash">
      <div className="dash-top">
        <img className="mark" src="img/logo-mark.png" alt="Unimate" />
        <button type="button" className="ic-btn soft" aria-label="All features" onClick={() => onGo('features')}><Grid size={20} /></button>
      </div>
      <h1 className="hello">Welcome back,<br />{USER.name}</h1>
      <p className="sub">How are you feeling today?</p>

      <section className="lvl" aria-label="Your level">
        <div className="lvl-row">
          <span className="lvl-badge">{USER.level}</span>
          <span className="lvl-txt"><b>Level {USER.level}</b><small>{points} pts</small></span>
          <span className="lvl-stat"><Zap size={18} /><span><b>{USER.streak}</b><small>streak</small></span></span>
          <span className="lvl-stat"><Trophy size={18} /><span><b>{USER.best}</b><small>best</small></span></span>
        </div>
        <div className="bar" role="progressbar" aria-valuemin={0} aria-valuemax={100} aria-valuenow={pct} aria-label="Progress to next level"><i style={{ width: pct + '%' }} /></div>
        <p className="lvl-next">{toNext} pts to next level</p>
      </section>

      <section className="checkin">
        <p className="ci-eye"><span className="ci-ic"><Flower size={16} /></span>Daily Check-in</p>
        <h2>Take a moment for yourself</h2>
        <p>Reflect on your emotions and track your wellbeing journey. Just 2 minutes.</p>
        <button type="button" className="btn-green sm" onClick={() => onToast('Check-in opens here in the full app')}>Start check-in</button>
      </section>

      <section className="card chall">
        <div className="chall-h"><span><b>Daily Challenges</b><small>{done}/{challenges.length} completed</small></span><em>+{bonus}</em></div>
        {challenges.map((c) => (
          <button key={c.id} type="button" className={'ch' + (c.done ? ' done' : '')} aria-pressed={c.done} onClick={() => onToggleChallenge(c.id)}>
            {c.done ? <CheckCircle size={20} /> : <Circle size={20} />}
            <span className="ch-ic" aria-hidden="true">{c.icon}</span>
            <span className="ch-t">{c.title}</span>
            <span className="ch-p">+{c.pts}</span>
          </button>
        ))}
      </section>

      <p className="caps">Your week</p>
      <div className="week">
        {WEEK.map((w) => (
          <div key={w.id} className="wk">
            <span className={'chip-ic ' + w.tone}><Ic name={w.icon} size={18} /></span>
            <b>{w.value}</b><small>{w.label}</small>
          </div>
        ))}
      </div>

      <p className="caps">Needs your attention</p>
      <button type="button" className="due" onClick={() => onGo('academic')}>
        <span className="due-ic"><Clock size={24} /></span>
        <span className="due-txt"><b>Assignment due tomorrow</b><small>Research Methods Essay · 3,000 words</small></span>
        <span className="due-when">Due: Tomorrow, 11:59 PM</span>
      </button>
      <button type="button" className="row-item" onClick={() => onToast('Opportunities open here in the full app')}>
        <span className="chip-ic yellow"><Briefcase size={18} /></span>
        <span><b>New opportunities</b><small>8 positions match your profile</small></span>
      </button>
      <button type="button" className="row-item" onClick={() => onGo('community')}>
        <span className="chip-ic purple"><Calendar size={18} /></span>
        <span><b>Upcoming event</b><small>Cultural mixer · Saturday 2PM</small></span>
      </button>

      <p className="caps">Explore</p>
      <div className="explore">
        <button type="button" onClick={() => onGo('guide')}><span className="chip-ic green big"><Target size={22} /></span>Guidance</button>
        <button type="button" onClick={() => onGo('academic')}><span className="chip-ic blue big"><Book size={22} /></span>Academic</button>
      </div>
    </div>
  );
}
