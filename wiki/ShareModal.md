# ShareModal

A modal for creating and managing share links.

## Installation

```jsx
import { ShareModal } from 'dashstudio';
```

## Props

| Name | Type | Default | Description |
|------|------|---------|-------------|
| isOpen | boolean | required | Controls modal visibility |
| onClose | function | required | Called when close button clicked |
| onCreateLink | function | required | Called with { allowDownload } when generating link |
| onDeleteLink | function | required | Called with link id when deleting |
| links | array | required | Array of existing share links |

### link object shape

```js
{
  id: string,
  url: string,
  expiresAt: string,    // ISO date string
  allowDownload: boolean,
  createdAt: string    // ISO date string
}
```

## Usage

```jsx
<ShareModal
  isOpen={showShare}
  onClose={() => setShowShare(false)}
  onCreateLink={handleCreateLink}
  onDeleteLink={handleDeleteLink}
  links={shareLinks}
/>
```

## Examples

### Create link with download permission
```jsx
<ShareModal
  isOpen={isOpen}
  onClose={onClose}
  onCreateLink={({ allowDownload }) => createShareLink(allowDownload)}
  onDeleteLink={deleteLink}
  links={links}
/>
```

## Notes

- Shows form to create new share links
- Each link shows URL, expiry date, and download permission status
- Copy button copies URL to clipboard
- Delete button removes individual links