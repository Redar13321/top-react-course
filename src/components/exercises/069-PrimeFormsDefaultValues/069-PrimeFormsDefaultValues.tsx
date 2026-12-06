import { useState } from 'react';

function PrimeFormsDefaultValues() {
  const [name, setName] = useState('Гость');
  const [agree, setAgree] = useState(true);

  return (
    <div>
      <input value={name} onChange={(e) => setName(e.target.value)} />
      <label>
        <input
          type="checkbox"
          checked={agree}
          onChange={(e) => setAgree(e.target.checked)}
        />
        Согласен
      </label>
      <p>
        {name}, согласие: {agree ? 'да' : 'нет'}
      </p>
    </div>
  );
}
export default PrimeFormsDefaultValues;
