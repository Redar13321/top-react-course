import { useState } from 'react';

function PrimeFormsSelectValue() {
  const [city, setCity] = useState('moscow');

  return (
    <div>
      <select value={city} onChange={(e) => setCity(e.target.value)}>
        <option value="moscow">Москва</option>
        <option value="spb">Санкт-Петербург</option>
      </select>
      <p>Город: {city}</p>
    </div>
  );
}
export default PrimeFormsSelectValue;
