import { useState } from 'react';

function Display({ count }: { count: number }) {
  return <p>Счётчик: {count}</p>;
}
function PrimeComponentsPassingStates() {
  const [count, setCount] = useState(0);

  return (
    <div>
      <Display count={count} />
      <button onClick={() => setCount(count + 1)}>+1</button>
    </div>
  );
}
export default PrimeComponentsPassingStates;
