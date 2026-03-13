# OtpForm

A one-time password (OTP) input form with 6 digit inputs.

## Installation

```jsx
import { OtpForm } from 'dashstudio';
```

## Props

| Name | Type | Default | Description |
|------|------|---------|-------------|
| onSubmit | function | required | Called with OTP string when submitted |
| onResend | function | - | Called when "Resend code" clicked |
| loading | boolean | false | Show loading state |
| error | string | - | Error message to display |

## Usage

```jsx
<OtpForm
  onSubmit={(otp) => verifyOtp(otp)}
  onResend={resendCode}
  loading={verifying}
  error={otpError}
/>
```

## Features

- 6 individual digit inputs
- Auto-advance to next input on digit entry
- Backspace navigates to previous input
- Paste handling: paste full OTP string to fill all inputs

## Notes

- OTP string joined and passed to onSubmit
- "Resend code" link calls onResend if provided