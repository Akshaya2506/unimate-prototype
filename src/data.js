// Prototype data, taken from the Unimate designs (MSc HCI dissertation, Version B).
export const USER = { name: 'Achu', level: 8, points: 1450, nextLevelAt: 2000, streak: 5, best: 12 };

export const CHALLENGES = [
  { id: 'reflect', icon: '☀️', title: 'Morning Reflection', pts: 15, done: true },
  { id: 'study', icon: '📚', title: 'Study Session', pts: 25, done: false },
];

export const WEEK = [
  { id: 'tasks', value: 12, label: 'Active tasks', tone: 'blue', icon: 'book' },
  { id: 'streak', value: 5, label: 'Day streak', tone: 'green', icon: 'check' },
  { id: 'events', value: 3, label: 'Events ahead', tone: 'purple', icon: 'calendar' },
];

export const ASSIGNMENTS = [
  { id: 'weekly', title: 'Weekly Reflection', module: 'Professional Development', group: 'Tomorrow', due: 'Tomorrow', xp: 50, status: 'done' },
  { id: 'ur', title: 'User Research Report', module: 'HCI Methods', group: 'Wednesday, Feb 25', due: '3d', status: 'progress' },
  { id: 'db', title: 'Database Design Project', module: 'Information Systems', group: 'Saturday, Feb 28', due: 'Feb 28', status: 'todo' },
  { id: 'lit', title: 'Literature Review', module: 'Research Methods', group: 'Thursday, Mar 05', due: 'Mar 05', status: 'todo' },
];

export const COMMUNITY_STATS = [
  { id: 'friends', value: 48, label: 'Friends connected', tone: 'purple', icon: 'users' },
  { id: 'groups', value: 5, label: 'Study groups', tone: 'blue', icon: 'book' },
  { id: 'month', value: 4, label: 'Events this month', tone: 'plain', icon: 'sparkles' },
  { id: 'attended', value: 12, label: 'Events attended', tone: 'plain', icon: 'trend' },
];

export const NEXT_UP = { id: 'mindful', tag: 'Wellness', title: 'Mindfulness Session', when: 'Today', where: 'Sports Centre', interested: 18 };

export const EVENTS = [
  { id: 'intl', tag: 'Social', tone: 'pink', icon: 'party', title: 'International Students', date: 'Feb 23', where: 'Student Union', interested: 45 },
  { id: 'skills', tag: 'Academic', tone: 'blue', icon: 'book', title: 'Study Skills', date: 'Feb 24', where: 'Hallward Library', interested: 30 },
  { id: 'fest', tag: 'Cultural', tone: 'purple', icon: 'globe', title: 'Cultural Festival', date: 'Feb 27', where: 'Portland Building', interested: 120 },
];

export const CHECKLIST = [
  { id: 'gp', title: 'Register with a GP', when: 'First Week', done: true },
  { id: 'bank', title: 'Set up UK bank account', when: 'First Week', done: true },
  { id: 'orient', title: 'Attend orientation sessions', when: 'First Week', done: true },
  { id: 'soc', title: 'Join student societies', when: 'First Month', done: false },
  { id: 'visa', title: 'Complete visa registration', when: 'First Week', done: true },
  { id: 'local', title: 'Explore local area', when: 'First Month', done: true },
  { id: 'email', title: 'Set up university email', when: 'Pre Arrival', done: true },
];

export const CONTACTS = [
  { id: 'emergency', title: 'Emergency Services', number: '999', note: 'Police, Fire, Ambulance', tone: 'red', icon: 'alert' },
  { id: 'security', title: 'University Security', number: '3333', note: '24/7 Campus Security', tone: 'plain', icon: 'shield' },
  { id: 'nhs', title: 'NHS Non-Emergency', number: '111', note: 'Medical advice & help', tone: 'plain', icon: 'phone' },
];

export const TIPS = [
  { id: 'lang', icon: '🗣️', title: 'Language & Communication', text: 'Join language exchange programs and practice with native speakers', tone: 'blue' },
  { id: 'friends', icon: '🤝', title: 'Making Friends', text: 'Join student societies and attend social events on campus', tone: 'green' },
  { id: 'culture', icon: '🏛️', title: 'British Culture', text: 'Queueing is important, "please" and "thank you" go a long way', tone: 'pink' },
];

export const FEATURES = [
  { id: 'dash', title: 'Mental Wellness', tone: 'pink', icon: 'heart' },
  { id: 'academic', title: 'Academic Support', tone: 'blue', icon: 'book' },
  { id: 'career', title: 'Career & Beyond', tone: 'yellow', icon: 'briefcase' },
  { id: 'community', title: 'Community', tone: 'purple', icon: 'users' },
  { id: 'guide', title: 'Guidance & Adaptation', tone: 'green', icon: 'compass' },
];
