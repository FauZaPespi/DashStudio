# ConfirmCode

A verification code display component with status indicators.

## Installation

```jsx
import { ConfirmCode } from 'dashstudio';
```

## Props

| Name | Type | Default | Description |
|------|------|---------|-------------|
| code | string | required | The verification code to display |
| status | `'waiting'` \| `'confirmed'` \| `'error'` | required | Current verification status |

## Usage

```jsx
<ConfirmCode code="AB3-994" status="waiting" />
<ConfirmCode code="AB3-994" status="confirmed" />
<ConfirmCode code="AB3-994" status="error" />
```

## Status States

- **waiting**: Neutral styling, shows "Waiting for confirmation..."
- **confirmed**: Green/success styling with check icon
- **error**: Red/error styling with warning icon

## Notes

- Different visual styling per status
- Check icon shown when confirmed
- Warning icon shown on error