import { useState, useEffect } from 'react';
import StepInput from '../StepInput/StepInput';
import Controls from '../Controls/Controls';
import CountHistory from '../CountHistory/CountHistory';

//=================================
function Counter() {
  const [count, setCount] = useState(0);
  const [step, setStep] = useState(1);
  const [history, setHistory] = useState<number[]>([]);

  //=================================
  useEffect(() => {
    const savedCount = localStorage.getItem('count');
    const savedStep = localStorage.getItem('step');
    const savedHistory = localStorage.getItem('history');

    if (savedCount !== null) setCount(parseInt(savedCount));
    if (savedStep !== null) setStep(parseInt(savedStep));
    if (savedHistory !== null) setHistory(JSON.parse(savedHistory));
  }, []);

  //=================================
  useEffect(() => {
    localStorage.setItem('count', count.toString());
    localStorage.setItem('step', step.toString());
    localStorage.setItem('history', JSON.stringify(history));
  }, [count, step, history]);

  //=================================
  useEffect(() => {
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'ArrowUp') handleIncrement();
      if (event.key === 'ArrowDown') handleDecrement();
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [count, step]);

  //=================================
  const handleIncrement = () => {
    const newCount = count + step;
    setCount(newCount);
    setHistory(previousHistory => [...previousHistory, newCount]);
  };

  const handleDecrement = () => {
    const newCount = count - step;
    setCount(newCount);
    setHistory(previousHistory => [...previousHistory, newCount]);
  };

  const handleReset = () => {
    setCount(0);
    setHistory([]);
  };

  const handleStepChange = (newValue: number) => {
    setStep(newValue);
  };

  //=================================
  return (
    <div>
      <h1>Counter: {count}</h1>
      <StepInput value={step} onChange={handleStepChange} />
      <Controls
        onIncrement={handleIncrement}
        onDecrement={handleDecrement}
        onReset={handleReset}
      />
      <CountHistory history={history} />
    </div>
  );
}

//=================================
export default Counter;
