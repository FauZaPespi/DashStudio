# LoginForm

A login form with username and password fields.

## Installation

```jsx
import { LoginForm } from 'dashstudio';
```

## Props

| Name | Type | Default | Description |
|------|------|---------|-------------|
| onSubmit | function | required | Called with { username, password } on form submit |
| loading | boolean | false | Show loading state, disable form |
| error | string | - | Error message to display |
| usernameLabel | string | `'Username'` | Label for username field |
| passwordLabel | string | `'Password'` | Label for password field |

## Usage

```jsx
<LoginForm
  onSubmit={({ username, password }) => login(username, password)}
  loading={isLoading}
  error={loginError}
/>
```

## Examples

### With custom labels
```jsx
<LoginForm
  onSubmit={handleLogin}
  usernameLabel="Email Address"
  passwordLabel="Password"
/>
```

## Notes

- Username and password inputs
- Submit button shows "Logging in..." when loading
- Error message displayed above form when provided