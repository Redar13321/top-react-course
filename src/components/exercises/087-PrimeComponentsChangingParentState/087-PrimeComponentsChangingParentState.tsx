import { useState } from 'react';

function ChildButton({ onIncrement }: { onIncrement: () => void }) {
  return <button onClick={onIncrement}>Увеличить</button>;
}

function PrimeComponentsChangingParentState() {
  const [count, setCount] = useState(0);

  return (
    <div>
      <p>Счётчик: {count}</p>
      <ChildButton onIncrement={() => setCount(count + 1)} />
    </div>
  );
}
export default PrimeComponentsChangingParentState;
