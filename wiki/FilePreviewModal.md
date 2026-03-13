# FilePreviewModal

A modal for previewing files with download capability.

## Installation

```jsx
import { FilePreviewModal } from 'dashstudio';
```

## Props

| Name | Type | Default | Description |
|------|------|---------|-------------|
| file | object | required | File object with name, type, url, size |
| isOpen | boolean | required | Controls modal visibility |
| onClose | function | required | Called when close button or backdrop clicked |

### file object shape

```js
{
  name: string,    // filename
  type: string,    // MIME type (e.g., 'image/png', 'application/pdf')
  url: string,     // file URL for preview/download
  size: number     // file size in bytes
}
```

## Usage

```jsx
<FilePreviewModal
  file={{
    name: 'screenshot.png',
    type: 'image/png',
    url: '/files/screenshot.png',
    size: 245000
  }}
  isOpen={showPreview}
  onClose={() => setShowPreview(false)}
/>
```

## Examples

### Image preview
```jsx
<FilePreviewModal
  file={{ name: 'photo.jpg', type: 'image/jpeg', url: '/photos/photo.jpg', size: 1200000 }}
  isOpen={isOpen}
  onClose={onClose}
/>
```

### PDF preview
```jsx
<FilePreviewModal
  file={{ name: 'document.pdf', type: 'application/pdf', url: '/docs/document.pdf', size: 4500000 }}
  isOpen={isOpen}
  onClose={onClose}
/>
```

## Notes

- Images (type starts with 'image/') show inline preview
- PDF and text files display in iframe
- Other file types show "Preview not available" message
- Download button always available regardless of preview support