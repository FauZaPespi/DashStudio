import { Badge } from '../interaction/Badge';
import { PixelIcon } from '../../utils/PixelIcon';

const STATE_VARIANT = {
  running: 'success',
  stopped: 'danger',
  restarting: 'warning',
  exited: 'neutral',
};

export function ContainerRow({ container, onStart, onStop, onRestart }) {
  const { id, name, state, image, ports = [] } = container || {};

  return (
    <div className="container-row">
      <div className="container-row__info">
        <span className="container-row__name">{name}</span>
        <Badge label={state} variant={STATE_VARIANT[state] || 'neutral'} />
        <span className="container-row__image">{image}</span>
        {ports.length > 0 && (
          <span className="container-row__ports">{ports.join(', ')}</span>
        )}
      </div>
      <div className="container-row__actions">
        {state !== 'running' && (
          <button
            className="container-row__btn container-row__btn--start"
            onClick={() => onStart && onStart(id)}
          >
            <PixelIcon name="check" size={12} />
            Start
          </button>
        )}
        {state === 'running' && (
          <button
            className="container-row__btn container-row__btn--stop"
            onClick={() => onStop && onStop(id)}
          >
            <PixelIcon name="close" size={12} />
            Stop
          </button>
        )}
        <button
          className="container-row__btn container-row__btn--restart"
          onClick={() => onRestart && onRestart(id)}
        >
          <PixelIcon name="settings" size={12} />
          Restart
        </button>
      </div>
    </div>
  );
}
