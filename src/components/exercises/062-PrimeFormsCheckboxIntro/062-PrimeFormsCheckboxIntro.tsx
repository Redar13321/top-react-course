import { useState } from 'react';

function PrimeFormsCheckboxIntro() {
  const [isChecked, setIsChecked] = useState(false);

  return (
    <div>
      <label>
        <input
          type="checkbox"
          checked={isChecked}
          onChange={(e) => setIsChecked(e.target.checked)}
        />
        Согласен
      </label>
      <p>Статус: {isChecked ? 'Да' : 'Нет'}</p>
    </div>
  );
}
export default PrimeFormsCheckboxIntro;
