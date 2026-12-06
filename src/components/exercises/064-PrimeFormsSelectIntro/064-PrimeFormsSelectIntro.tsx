import { useState } from 'react';

function PrimeFormsSelectIntro() {
  const [selected, setSelected] = useState('');

  return (
    <div>
      <select value={selected} onChange={(e) => setSelected(e.target.value)}>
        <option value="">-- Выберите --</option>
        <option value="one">Один</option>
        <option value="two">Два</option>
      </select>
      <p>Выбрано: {selected}</p>
    </div>
  );
}
export default PrimeFormsSelectIntro;
