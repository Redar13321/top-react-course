import { useState } from 'react';

function PrimeFormsCheckboxConditionalRendering() {
  const [showExtra, setShowExtra] = useState(false);

  return (
    <div>
      <label>
        <input
          type="checkbox"
          checked={showExtra}
          onChange={(e) => setShowExtra(e.target.checked)}
        />
        Показать дополнительное поле
      </label>
      {showExtra && <p>Дополнительный контент</p>}
    </div>
  );
}
export default PrimeFormsCheckboxConditionalRendering;
