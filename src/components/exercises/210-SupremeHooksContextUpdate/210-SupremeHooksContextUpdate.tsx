import { createContext, useContext, useState } from 'react';

const CountContext = createContext<{
  count: number;
  setCount: (n: number) => void;
}>({
  count: 0,
  setCount: () => {},
});

function Child() {
  const { count, setCount } = useContext(CountContext);
  return (
    <div>
      <p>{count}</p>
      <button onClick={() => setCount(count + 1)}>+1</button>
    </div>
  );
}

function SupremeHooksContextUpdate() {
  const [count, setCount] = useState(0);

  return (
    <CountContext.Provider value={{ count, setCount }}>
      <Child />
    </CountContext.Provider>
  );
}
export default SupremeHooksContextUpdate;
