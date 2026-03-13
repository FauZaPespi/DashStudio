import { PixelIcon } from '../../utils/PixelIcon';

export function UnderConstruction() {
  return (
    <div className="under-construction">
      <div className="under-construction__icon">
        <PixelIcon name="warning" size={48} />
      </div>
      <div className="under-construction__title">Under Construction</div>
      <div className="under-construction__message">
        This section is not yet available. Check back soon.
      </div>
    </div>
  );
}
