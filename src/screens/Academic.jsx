import { useState } from 'react';
import { Calendar, Clock, Award, CheckCircle } from '../components/Icons.jsx';

const LABEL = { todo: 'Not Started', progress: 'In Progress', done: 'Done' };
const NEXT = { todo: 'progress', progress: 'done', done: 'todo' };

export default function Academic({ assignments, onCycle }) {
  const [tab, setTab] = useState('assignments');
  const count = (s) => assignments.filter((a) => a.status === s).length;
  const groups = [...new Set(assignments.map((a) => a.group))];

  return (
    <div className="academic">
      <div className="stat3">
        <div><b>{count('todo')}</b><small>To Start</small></div>
        <div className="hl"><b>{count('progress')}</b><small>In Progress</small></div>
        <div><b>{count('done')}</b><small>Completed</small></div>
      </div>
      <div className="seg" role="tablist" aria-label="Academic">
        <button type="button" role="tab" aria-selected={tab === 'assignments'} className={tab === 'assignments' ? 'on' : ''} onClick={() => setTab('assignments')}>Assignments</button>
        <button type="button" role="tab" aria-selected={tab === 'resources'} className={tab === 'resources' ? 'on' : ''} onClick={() => setTab('resources')}>Resources &amp; Support</button>
      </div>

      {tab === 'resources' ? (
        <p className="placeholder">Library help, writing support and study guides sit here in the full design.</p>
      ) : (
        <ol className="timeline">
          {groups.map((g) => (
            <li key={g}>
              <p className="tl-date"><span className="tl-ic"><Calendar size={16} /></span>{g}</p>
              {assignments.filter((a) => a.group === g).map((a) => (
                <article key={a.id} className={'asg ' + a.status}>
                  <button type="button" className="asg-state" aria-label={`${a.title}: ${LABEL[a.status]}. Tap to mark as ${LABEL[NEXT[a.status]]}`} onClick={() => onCycle(a.id)}>
                    {a.status === 'done' ? <CheckCircle size={22} sw={2} /> : <i />}
                  </button>
                  <div className="asg-body">
                    <h3>{a.title}</h3>
                    <p>{a.module}</p>
                    <p className="asg-meta"><Clock size={14} />{a.due}{a.xp && <><span className="dot" />{<Award size={14} />}<span className="xp">+{a.xp} XP</span></>}</p>
                    {a.status === 'progress' && <span className="asg-bar"><i /></span>}
                  </div>
                  <span className="pill">{LABEL[a.status]}</span>
                </article>
              ))}
            </li>
          ))}
        </ol>
      )}
    </div>
  );
}
