export function SkeletonBlock({ width = '100%', height = 12, style = {}, className = '' }) {
  return (
    <div
      className={className}
      style={{
        width,
        height,
        backgroundColor: '#3A3A3D',
        ...style,
      }}
    />
  );
}
