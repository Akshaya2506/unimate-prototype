import { useEffect } from 'react';
import { Sparkles } from '../components/Icons.jsx';

export default function Splash({ onDone }) {
  useEffect(() => {
    const t = setTimeout(onDone, 1800);
    return () => clearTimeout(t);
  }, [onDone]);
  return (
    <button type="button" className="splash" onClick={onDone} aria-label="Unimate. Your wellness journey starts here. Tap to continue.">
      <span className="tile"><img src="img/logo-mark.png" alt="" /></span>
      <h1>Unimate</h1>
      <p><Sparkles size={16} />Your wellness journey starts here</p>
      <span className="dots" aria-hidden="true"><i /><i /><i /></span>
    </button>
  );
}
