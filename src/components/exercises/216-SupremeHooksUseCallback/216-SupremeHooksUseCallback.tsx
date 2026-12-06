import { useState, useCallback } from 'react';

function SupremeHooksUseCallback() {
  const [count, setCount] = useState(0);

  const increment = useCallback(() => {
    setCount((c) => c + 1);
  }, []);

  return (
    <div>
      <p>{count}</p>
      <button onClick={increment}>+1</button>
    </div>
  );
}
export default SupremeHooksUseCallback;
