import type { ControlsProps } from '../../types';

function Controls({ onIncrement, onDecrement, onReset }: ControlsProps) {
  return (
    <div>
      <button onClick={onIncrement}>+</button>
      <button onClick={onDecrement}>−</button>
      <button onClick={onReset}>Reset</button>
    </div>
  );
}

export default Controls;
