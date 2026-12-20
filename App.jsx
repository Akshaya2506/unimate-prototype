import { useCallback, useEffect, useRef, useState } from 'react';
import PhoneShell from './components/PhoneShell.jsx';
import TabBar from './components/TabBar.jsx';
import SubHeader from './components/SubHeader.jsx';
import Toast from './components/Toast.jsx';
import Splash from './screens/Splash.jsx';
import SignIn from './screens/SignIn.jsx';
import Dashboard from './screens/Dashboard.jsx';
import Features from './screens/Features.jsx';
import Academic from './screens/Academic.jsx';
import Community from './screens/Community.jsx';
import Guidance from './screens/Guidance.jsx';
import { USER, CHALLENGES, ASSIGNMENTS, CHECKLIST } from './data.js';

const TITLES = { academic: 'Academic Support', community: 'Community', guide: 'Guidance & Adaptation' };
const NEXT = { todo: 'progress', progress: 'done', done: 'todo' };

export default function App() {
  const [stage, setStage] = useState('splash'); // splash | signin | app
  const [screen, setScreen] = useState('dash'); // dash | features | academic | community | guide
  const [history, setHistory] = useState([]);
  const [challenges, setChallenges] = useState(CHALLENGES);
  const [assignments, setAssignments] = useState(ASSIGNMENTS);
  const [joined, setJoined] = useState([]);
  const [checklist, setChecklist] = useState(CHECKLIST);
  const [toast, setToast] = useState('');
  const timer = useRef(null);
  const body = useRef(null);

  const say = useCallback((text) => {
    clearTimeout(timer.current);
    setToast(text);
    timer.current = setTimeout(() => setToast(''), 2200);
  }, []);

  useEffect(() => { body.current?.scrollTo(0, 0); }, [screen, stage]);

  // Points start at the designed total, which already includes completed challenges.
  const basePoints = USER.points - CHALLENGES.filter((c) => c.done).reduce((s, c) => s + c.pts, 0);
  const points = basePoints + challenges.filter((c) => c.done).reduce((s, c) => s + c.pts, 0);

  const go = (to) => { if (to === screen) return; setHistory((h) => [...h, screen]); setScreen(to); };
  const tab = (to) => { setHistory([]); setScreen(to); };
  const back = () => { setScreen(history.length ? history[history.length - 1] : 'dash'); setHistory((h) => h.slice(0, -1)); };

  const toggleChallenge = (id) => {
    const c = challenges.find((x) => x.id === id);
    setChallenges(challenges.map((x) => (x.id === id ? { ...x, done: !x.done } : x)));
    say(c.done ? `${c.title} unticked` : `+${c.pts} pts · ${c.title} done`);
  };
  const cycle = (id) => setAssignments(assignments.map((a) => (a.id === id ? { ...a, status: NEXT[a.status] } : a)));
  const toggleJoin = (id) => {
    const on = joined.includes(id);
    setJoined(on ? joined.filter((x) => x !== id) : [...joined, id]);
    say(on ? 'Removed from your plans' : 'Added to your plans');
  };
  const toggleCheck = (id) => setChecklist(checklist.map((c) => (c.id === id ? { ...c, done: !c.done } : c)));

  if (stage === 'splash') return <PhoneShell light><Splash onDone={() => setStage('signin')} /></PhoneShell>;
  if (stage === 'signin') {
    return (
      <PhoneShell light>
        <SignIn onSignIn={() => { setStage('app'); tab('dash'); }} onToast={say} />
        <Toast text={toast} />
      </PhoneShell>
    );
  }

  const active = screen === 'features' ? null : screen;
  let view;
  if (screen === 'dash') view = <Dashboard points={points} challenges={challenges} onToggleChallenge={toggleChallenge} onGo={go} onToast={say} />;
  else if (screen === 'features') view = <Features onBack={back} onGo={(id) => (id === 'dash' ? tab('dash') : go(id))} onToast={say} />;
  else if (screen === 'academic') view = <Academic assignments={assignments} onCycle={cycle} />;
  else if (screen === 'community') view = <Community joined={joined} onToggle={toggleJoin} />;
  else view = <Guidance checklist={checklist} onToggle={toggleCheck} />;

  return (
    <PhoneShell>
      {TITLES[screen] && <SubHeader title={TITLES[screen]} onBack={back} onBell={() => say('1 new notification')} />}
      <main className={'body' + (screen === 'features' ? ' grey' : '')} ref={body}>{view}</main>
      {screen !== 'features' && <TabBar active={active} onTab={tab} />}
      <Toast text={toast} />
    </PhoneShell>
  );
}
