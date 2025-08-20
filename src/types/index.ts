export interface StepInputProps {
  value: number;
  onChange: (newValue: number) => void;
}

export interface ControlsProps {
  onIncrement: () => void;
  onDecrement: () => void;
  onReset: () => void;
}

export interface CountHistoryProps {
  history: number[];
}
