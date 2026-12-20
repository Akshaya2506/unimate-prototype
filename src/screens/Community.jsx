import { Heart, Calendar, MapPin, Users } from '../components/Icons.jsx';
import Ic from '../components/Ic.jsx';
import { COMMUNITY_STATS, NEXT_UP, EVENTS } from '../data.js';

export default function Community({ joined, onToggle }) {
  const count = (id, base) => base + (joined.includes(id) ? 1 : 0);
  const nextOn = joined.includes(NEXT_UP.id);
  return (
    <div className="community">
      <div className="cstats">
        {COMMUNITY_STATS.map((s) => (
          <div key={s.id} className={'cstat ' + s.tone}>
            <span className="cs-ic"><Ic name={s.icon} size={20} /></span>
            <b>{s.value}</b><small>{s.label}</small>
          </div>
        ))}
      </div>

      <p className="caps">Next up</p>
      <section className="next">
        <div className="next-h"><span className="next-ic"><Heart size={20} /></span><span><em>{NEXT_UP.tag}</em><b>{NEXT_UP.title}</b></span></div>
        <p><Calendar size={15} />{NEXT_UP.when}</p>
        <p><MapPin size={15} />{NEXT_UP.where}</p>
        <p><Users size={15} />{count(NEXT_UP.id, NEXT_UP.interested)} interested</p>
        <button type="button" className={'next-btn' + (nextOn ? ' on' : '')} aria-pressed={nextOn} onClick={() => onToggle(NEXT_UP.id)}>{nextOn ? 'You’re interested ✓' : "I'm interested"}</button>
      </section>

      <p className="caps">Upcoming events</p>
      <div className="events">
        {EVENTS.map((e) => {
          const on = joined.includes(e.id);
          return (
            <article key={e.id} className="ev">
              <div className="ev-top"><span className={'chip-ic ' + e.tone}><Ic name={e.icon} size={17} /></span><em className={'tag ' + e.tone}>{e.tag}</em></div>
              <h3>{e.title}</h3>
              <p><Calendar size={14} />{e.date}</p>
              <p><MapPin size={14} />{e.where}</p>
              <div className="ev-foot"><small>{count(e.id, e.interested)} interested</small><button type="button" className={on ? 'on' : ''} aria-pressed={on} onClick={() => onToggle(e.id)}>{on ? 'Joined' : 'Join'}</button></div>
            </article>
          );
        })}
      </div>
    </div>
  );
}
