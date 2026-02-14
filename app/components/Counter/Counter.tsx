import { useState } from "react";

export type CounterProps = {
  initialCount: number;
};

export const COUNTER_LABELS = {
  INCREMENT: () => "Increment",
  DECREMENT: () => "Decrement",
  RESET: () => "Reset",
  COUNT: (count: number) => `Count: ${count}`,
} as const;

export const Counter = (props: CounterProps) => {
  const [count, setCount] = useState(props.initialCount);

  const increment = () => {
    setCount((prev) => prev + 1);
  };

  const decrement = () => {
    setCount((prev) => prev - 1);
  };

  const reset = () => {
    setCount(props.initialCount);
  };

  return (
    <div>
      <span>{COUNTER_LABELS.COUNT(count)}</span>
      <div>
        <button onClick={increment}>{COUNTER_LABELS.INCREMENT()}</button>
        <button onClick={decrement}>{COUNTER_LABELS.DECREMENT()}</button>
        <button onClick={reset}>{COUNTER_LABELS.RESET()}</button>
      </div>
    </div>
  );
};
