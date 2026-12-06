import { useState } from 'react';

function PrimeStatesUsing() {
  const [count, setCount] = useState(0);

  return (
    <div>
      <p>Счётчик: {count}</p>
      <button onClick={() => setCount(count + 1)}>+1</button>
    </div>
  );
}
export default PrimeStatesUsing;
