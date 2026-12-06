import { useState } from 'react';

function PrimeFormsInputOutput() {
  const [name, setName] = useState('');

  return (
    <div>
      <input
        placeholder="Введите имя"
        value={name}
        onChange={(e) => setName(e.target.value)}
      />
      <p>Привет, {name || 'гость'}!</p>
    </div>
  );
}
export default PrimeFormsInputOutput;
