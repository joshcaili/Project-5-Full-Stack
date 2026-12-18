import { useState } from 'react';
import '../css/AuthForm.css';

function AuthForm() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');

  return (
    <form className="auth" onSubmit={event => event.preventDefault()}>
      <h2 className="small-title">ACCOUNT</h2>
      <label htmlFor="email">Email</label>
      <input
        id="email"
        type="email"
        autoComplete="email"
        required
        value={email}
        onChange={event => setEmail(event.target.value)}
      />
      <label htmlFor="password">Password</label>
      <input
        id="password"
        type="password"
        autoComplete="current-password"
        required
        value={password}
        onChange={event => setPassword(event.target.value)}
      />
      <div className="auth-buttons">
        <button type="button">Log in</button>
        <button type="button" value="signup">Sign up</button>
      </div>
      <p role="status"></p>
    </form>
  );
}

export default AuthForm;
