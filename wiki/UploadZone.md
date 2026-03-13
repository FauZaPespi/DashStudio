# UploadZone

A drag-and-drop file upload zone with click-to-browse support.

## Installation

```jsx
import { UploadZone } from 'dashstudio';
```

## Props

| Name | Type | Default | Description |
|------|------|---------|-------------|
| onUpload | function | required | Called with array of File objects when files selected |
| accept | string | - | MIME types or extensions to accept (e.g., '.jpg,.png') |
| multiple | boolean | true | Allow multiple file selection |
| disabled | boolean | false | Disable the upload zone |
| children | ReactNode | - | Custom content to render in the zone |

## Usage

```jsx
<UploadZone
  onUpload={(files) => handleFiles(files)}
  accept=".jpg,.png,.pdf"
  multiple
/>
```

## Examples

### With custom children
```jsx
<UploadZone onUpload={handleUpload}>
  <div style={{ textAlign: 'center' }}>
    <PixelIcon name="file" size={48} />
    <p>Drop files here or click to browse</p>
  </div>
</UploadZone>
```

### Image-only upload
```jsx
<UploadZone
  onUpload={handleImages}
  accept="image/*"
  multiple={false}
/>
```

## Notes

- Supports both drag-and-drop and click-to-browse
- Hidden file input triggered on click
- Files passed as File objects to onUpload callback
- Visual feedback when dragging over zone