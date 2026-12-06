import { useState } from 'react';

function PrimeFormsRadio() {
  const [gender, setGender] = useState('male');

  return (
    <div>
      <label>
        <input
          type="radio"
          value="male"
          checked={gender === 'male'}
          onChange={(e) => setGender(e.target.value)}
        />
        Мужской
      </label>
      <label>
        <input
          type="radio"
          value="female"
          checked={gender === 'female'}
          onChange={(e) => setGender(e.target.value)}
        />
        Женский
      </label>
      <p>Выбрано: {gender}</p>
    </div>
  );
}
export default PrimeFormsRadio;
