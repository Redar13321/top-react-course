import { useState } from 'react';

function PrimeFormsSelectArray() {
  const options = ['Яблоко', 'Банан', 'Вишня'];
  const [fruit, setFruit] = useState('');

  return (
    <div>
      <select value={fruit} onChange={(e) => setFruit(e.target.value)}>
        <option value="">Выберите фрукт</option>
        {options.map((opt) => (
          <option key={opt} value={opt}>
            {opt}
          </option>
        ))}
      </select>
      <p>Фрукт: {fruit}</p>
    </div>
  );
}
export default PrimeFormsSelectArray;
