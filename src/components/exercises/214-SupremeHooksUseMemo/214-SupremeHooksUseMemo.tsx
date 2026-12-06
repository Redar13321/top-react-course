import { useState, useMemo } from 'react';

function SupremeHooksUseMemo() {
  const [count, setCount] = useState(0);
  const [other, setOther] = useState(0);

  const doubled = useMemo(() => {
    console.log('Вычисление doubled');
    return count * 2;
  }, [count]);

  return (
    <div>
      <p>
        count: {count}, doubled: {doubled}
      </p>
      <button onClick={() => setCount(count + 1)}>Изменить count</button>
      <button onClick={() => setOther(other + 1)}>Изменить other</button>
    </div>
  );
}
export default SupremeHooksUseMemo;
