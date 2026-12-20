import { Heart, Book, Users, Calendar } from './Icons.jsx';

const TABS = [
  ['dash', 'Wellbeing home', Heart],
  ['academic', 'Academic', Book],
  ['community', 'Community', Users],
  ['guide', 'Guidance', Calendar],
];

export default function TabBar({ active, onTab }) {
  return (
    <nav className="tabbar" aria-label="App tabs">
      {TABS.map(([id, label, Icon]) => (
        <button key={id} type="button" className={active === id ? 'on' : ''} aria-label={label} aria-current={active === id ? 'page' : undefined} onClick={() => onTab(id)}>
          <Icon size={23} />
        </button>
      ))}
    </nav>
  );
}
