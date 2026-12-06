import { useState } from 'react';

function PrimeDataObjectsArrayAdding() {
  const [items, setItems] = useState<{ id: number; name: string }[]>([]);
  const [name, setName] = useState('');

  const add = () => {
    if (name.trim()) {
      setItems([...items, { id: Date.now(), name: name.trim() }]);
      setName('');
    }
  };

  return (
    <div>
      <input value={name} onChange={(e) => setName(e.target.value)} />
      <button onClick={add}>Добавить</button>
      <ul>
        {items.map((item) => (
          <li key={item.id}>{item.name}</li>
        ))}
      </ul>
    </div>
  );
}
export default PrimeDataObjectsArrayAdding;
