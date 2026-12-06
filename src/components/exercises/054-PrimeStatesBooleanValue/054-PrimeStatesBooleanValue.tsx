import { useState } from 'react';

function PrimeStatesBooleanValue() {
  const [isVisible, setIsVisible] = useState(true);

  return (
    <div>
      <button onClick={() => setIsVisible(!isVisible)}>Переключить</button>
      {isVisible && <p>Элемент виден</p>}
    </div>
  );
}
export default PrimeStatesBooleanValue;
