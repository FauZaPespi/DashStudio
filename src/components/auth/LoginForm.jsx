import { useState } from 'react';
import { Input } from '../forms/Input';
import { Button } from '../forms/Button';

export function LoginForm({
  onSubmit,
  loading = false,
  error,
  usernameLabel = 'Username',
  passwordLabel = 'Password',
}) {
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');

  function handleSubmit(e) {
    e.preventDefault();
    if (onSubmit) onSubmit({ username, password });
  }

  return (
    <form className="login-form" onSubmit={handleSubmit}>
      <div className="login-form__fields">
        <div className="login-form__field">
          <Input
            label={usernameLabel}
            id="login-username"
            value={username}
            onChange={(e) => setUsername(e.target.value)}
            disabled={loading}
            required
          />
        </div>
        <div className="login-form__field">
          <Input
            label={passwordLabel}
            id="login-password"
            type="password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            disabled={loading}
            required
          />
        </div>
      </div>

      {error && (
        <div className="login-form__error">
          <span className="login-form__error-text">{error}</span>
        </div>
      )}

      <div className="login-form__actions">
        <Button type="submit" variant="primary" size="md" disabled={loading}>
          {loading ? 'Logging in...' : 'Login'}
        </Button>
      </div>
    </form>
  );
}
