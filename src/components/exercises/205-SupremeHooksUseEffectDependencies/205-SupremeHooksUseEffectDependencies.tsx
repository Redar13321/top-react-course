import { useState, useEffect } from 'react';

function SupremeHooksUseEffectDependencies() {
  const [count, setCount] = useState(0);

  useEffect(() => {
    console.log('count изменился:', count);
  }, [count]);

  return (
    <div>
      <p>{count}</p>
      <button onClick={() => setCount(count + 1)}>+1</button>
    </div>
  );
}
export default SupremeHooksUseEffectDependencies;
