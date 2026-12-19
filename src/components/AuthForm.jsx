import { useState } from 'react';
import { supabase } from '../supabase';
import '../css/AuthForm.css';

function AuthForm() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [message, setMessage] = useState('');
  const [error, setError] = useState('');
  const [pending, setPending] = useState(false);

  async function handleSubmit(event) {
    event.preventDefault();
    if (pending) return;

    setMessage('');
    setError('');
    if (!supabase) {
      setError('Set the Supabase URL and publishable key to enable accounts.');
      return;
    }

    // Both buttons submit the form. Pressing Enter defaults to Log in.
    const button = event.nativeEvent.submitter;
    const signingUp = button && button.value === 'signup';
    if (signingUp && password.length < 6) {
      setError('Use at least 6 characters for your password.');
      return;
    }

    setPending(true);
    try {
      const credentials = { email: email.trim(), password };
      let result;
      if (signingUp) {
        result = await supabase.auth.signUp(credentials);
      } else {
        result = await supabase.auth.signInWithPassword(credentials);
      }

      if (result.error) {
        setError(result.error.message);
        return;
      }

      setPassword('');
      if (!signingUp) {
        setMessage('You are logged in.');
      } else if (result.data.session) {
        setMessage('Account created. You are logged in.');
      } else {
        setMessage('Check your email to confirm your account, then log in.');
      }
    } catch {
      setError('Could not reach Supabase. Please try again.');
    } finally {
      setPending(false);
    }
  }

  return (
    <form className="auth" onSubmit={handleSubmit}>
      <h2 className="small-title">ACCOUNT</h2>
      <label htmlFor="email">Email</label>
      <input
        id="email"
        type="email"
        autoComplete="email"
        disabled={pending}
        required
        value={email}
        onChange={event => setEmail(event.target.value)}
      />
      <label htmlFor="password">Password</label>
      <input
        id="password"
        type="password"
        autoComplete="current-password"
        disabled={pending}
        required
        value={password}
        onChange={event => setPassword(event.target.value)}
      />
      <div className="auth-buttons">
        <button type="submit" disabled={pending}>Log in</button>
        <button type="submit" value="signup" disabled={pending}>Sign up</button>
      </div>
      {error && <p role="alert">{error}</p>}
      <p role="status">{pending ? 'Please wait...' : message}</p>
    </form>
  );
}

export default AuthForm;
