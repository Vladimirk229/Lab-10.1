import type { ChangeEvent } from 'react';
import type { StepInputProps } from '../../types';

function StepInput({ value, onChange }: StepInputProps) {
  const handleInputChange = (inputEvent: ChangeEvent<HTMLInputElement>) => {
    const newValue = parseInt(inputEvent.target.value);
    if (!isNaN(newValue) && newValue >= 1) {
      onChange(newValue);
    }
  };

  return (
    <div>
      <label>
        Step:
        <input
          type="number"
          value={value}
          min={1}
          onChange={handleInputChange}
        />
      </label>
    </div>
  );
}

export default StepInput;
