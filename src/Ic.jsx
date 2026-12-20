import * as I from './Icons.jsx';

// Look up an icon by name, for data-driven lists.
const MAP = {
  heart: I.Heart, book: I.Book, users: I.Users, calendar: I.Calendar, check: I.CheckCircle, sparkles: I.Sparkles, trend: I.TrendingUp,
  briefcase: I.Briefcase, compass: I.Compass, alert: I.Alert, shield: I.Shield, phone: I.Phone, party: I.Party, globe: I.Globe,
};
export default function Ic({ name, ...p }) {
  const C = MAP[name] || I.Circle;
  return <C {...p} />;
}
