import { useState } from "react";

export type CounterProps = {
  initialCount: number;
};

export const Counter = (props: CounterProps) => {
  const [count, setCount] = useState(0);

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
      <span>{`Count: ${count}`}</span>
      <div>
        <button onClick={increment}>Increment</button>
        <button onClick={decrement}>Decrement</button>
        <button onClick={reset}>Reset</button>
      </div>
    </div>
  );
};
