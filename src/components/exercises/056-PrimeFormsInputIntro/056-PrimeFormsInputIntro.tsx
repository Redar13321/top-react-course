import { useState } from 'react';

function PrimeFormsInputIntro() {
  const [value, setValue] = useState('');

  return (
    <div>
      <input value={value} onChange={(e) => setValue(e.target.value)} />
      <p>Введено: {value}</p>
    </div>
  );
}
export default PrimeFormsInputIntro;
