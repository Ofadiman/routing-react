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
    <div className="flex flex-col gap-4">
      <span>{COUNTER_LABELS.COUNT(count)}</span>
      <div className="flex gap-2">
        <button
          className="px-4 py-2 rounded-md border border-gray-300 cursor-pointer bg-white active:bg-gray-200 transition-colors duration-150 focus:outline-none focus:ring-2 focus:ring-gray-400 focus:ring-offset-1"
          onClick={increment}
        >
          {COUNTER_LABELS.INCREMENT()}
        </button>
        <button
          className="px-4 py-2 rounded-md border border-gray-300 cursor-pointer bg-white active:bg-gray-200 transition-colors duration-150 focus:outline-none focus:ring-2 focus:ring-gray-400 focus:ring-offset-1"
          onClick={decrement}
        >
          {COUNTER_LABELS.DECREMENT()}
        </button>
        <button
          className="px-4 py-2 rounded-md border border-gray-300 cursor-pointer bg-white active:bg-gray-200 transition-colors duration-150 focus:outline-none focus:ring-2 focus:ring-gray-400 focus:ring-offset-1"
          onClick={reset}
        >
          {COUNTER_LABELS.RESET()}
        </button>
      </div>
    </div>
  );
};
