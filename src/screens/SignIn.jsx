import { useState } from 'react';
import { Mail, Lock, Eye, EyeOff, Sparkles, Google, Facebook } from '../components/Icons.jsx';

const EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export default function SignIn({ onSignIn, onToast }) {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [show, setShow] = useState(false);
  const [errors, setErrors] = useState({});

  const submit = (e) => {
    e.preventDefault();
    const next = {};
    if (!EMAIL.test(email)) next.email = 'Enter your student email, like name@student.ac.uk';
    if (password.length < 6) next.password = 'Use at least 6 characters';
    setErrors(next);
    if (!Object.keys(next).length) onSignIn();
  };

  return (
    <div className="signin">
      <div className="si-top">
        <span className="tile sm"><img src="img/logo-mark.png" alt="" /></span>
        <h1>Welcome back</h1>
        <p>Sign in to continue your wellness journey</p>
      </div>
      <form className="si-card" onSubmit={submit} noValidate>
        <label className="fld">
          <span>Email address</span>
          <span className="inp"><Mail size={19} /><input type="email" inputMode="email" autoComplete="email" placeholder="your.email@student.ac.uk" value={email} onChange={(e) => setEmail(e.target.value)} aria-invalid={!!errors.email} /></span>
          {errors.email && <small className="err">{errors.email}</small>}
        </label>
        <label className="fld">
          <span>Password</span>
          <span className="inp"><Lock size={19} /><input type={show ? 'text' : 'password'} autoComplete="current-password" placeholder="Enter your password" value={password} onChange={(e) => setPassword(e.target.value)} aria-invalid={!!errors.password} />
            <button type="button" className="eye" aria-label={show ? 'Hide password' : 'Show password'} onClick={() => setShow(!show)}>{show ? <EyeOff size={19} /> : <Eye size={19} />}</button>
          </span>
          {errors.password && <small className="err">{errors.password}</small>}
        </label>
        <button type="button" className="forgot" onClick={() => onToast('We’ve sent a reset link to your email')}>Forgot password?</button>
        <button type="submit" className="btn-green">Sign in</button>
        <div className="or"><span>or continue with</span></div>
        <div className="si-social">
          <button type="button" onClick={onSignIn}><Google />Google</button>
          <button type="button" className="fb" onClick={onSignIn}><Facebook />Facebook</button>
        </div>
        <p className="si-foot">Don't have an account? <button type="button" className="link" onClick={() => onToast('Sign-up opens here in the full app')}>Sign up</button></p>
      </form>
      <p className="safe"><Sparkles size={16} />A safe space for international students</p>
    </div>
  );
}
