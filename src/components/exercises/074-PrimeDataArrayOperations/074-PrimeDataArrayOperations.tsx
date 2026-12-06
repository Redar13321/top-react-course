import { useState } from 'react';

function PrimeDataArrayOperations() {
  const [items, setItems] = useState([1, 2, 3]);

  const removeLast = () => setItems(items.slice(0, -1));
  const doubleAll = () => setItems(items.map((n) => n * 2));

  return (
    <div>
      <p>Массив: {items.join(', ')}</p>
      <button onClick={removeLast}>Удалить последний</button>
      <button onClick={doubleAll}>Удвоить все</button>
    </div>
  );
}
export default PrimeDataArrayOperations;
