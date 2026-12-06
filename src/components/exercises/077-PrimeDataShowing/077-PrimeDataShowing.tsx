import { useState } from 'react';
import id from '../id';

function PrimeDataShowing() {
  const [products, setProducts] = useState([
    { id: id(), title: 'Хлеб', showDesc: false, desc: 'Ну, это хлеб' },
    { id: id(), title: 'Молоко', showDesc: false, desc: 'Ну, это молоко' },
  ]);

  const remove = (id: string) => {
    setProducts(products.filter((p) => p.id !== id));
  };

  const toogleInfo = (id: string) => {
    setProducts(
      products.map((p) => {
        if (p.id === id) {
          p.showDesc = !p.showDesc;
        }
        return p;
      }),
    );
  };

  return (
    <ul>
      {products.map((p) => (
        <li key={p.id}>
          {p.title}
          <button onClick={() => remove(p.id)}>Удалить</button>
          <button onClick={() => toogleInfo(p.id)}>Инфа</button>
          {p.showDesc && <p>{p.desc || p.title}</p>}
        </li>
      ))}
    </ul>
  );
}
export default PrimeDataShowing;
