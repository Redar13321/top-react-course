import { useState } from 'react';

function PrimeDataObjectsArrayOperations() {
  const [products, setProducts] = useState([
    { id: 1, title: 'Хлеб' },
    { id: 2, title: 'Молоко' },
  ]);

  const remove = (id: number) => {
    setProducts(products.filter((p) => p.id !== id));
  };

  return (
    <ul>
      {products.map((p) => (
        <li key={p.id}>
          {p.title}
          <button onClick={() => remove(p.id)}>Удалить</button>
        </li>
      ))}
    </ul>
  );
}
export default PrimeDataObjectsArrayOperations;
