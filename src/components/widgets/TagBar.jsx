import { useState } from 'react';
import { Tag } from './Tag';

export function TagBar({
  tags: tagsProp = [],
  onRemove,
  title = 'Active Tags',
}) {
  const isControlled = typeof onRemove === 'function';
  const [internalTags, setInternalTags] = useState(tagsProp);

  const tags = isControlled ? tagsProp : internalTags;

  const handleRemove = (id) => {
    if (isControlled) {
      onRemove(id);
    } else {
      setInternalTags((prev) => prev.filter((t) => t.id !== id));
    }
  };

  return (
    <div className="card">
      <div className="card__title">{title}</div>
      <div className="tag-bar">
        {tags.map((tag) => (
          <Tag
            key={tag.id}
            label={tag.label}
            color={tag.color}
            onRemove={() => handleRemove(tag.id)}
          />
        ))}
      </div>
    </div>
  );
}
