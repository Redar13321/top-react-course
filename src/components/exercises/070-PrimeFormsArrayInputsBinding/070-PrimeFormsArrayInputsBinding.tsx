import { useState } from 'react';

function PrimeFormsArrayInputsBinding() {
  const [values, setValues] = useState(['', '', '']);

  const updateValue = (index: number, value: string) => {
    setValues((prev) => prev.map((v, i) => (i === index ? value : v)));
  };

  return (
    <div>
      {values.map((value, index) => (
        <input
          key={index}
          value={value}
          onChange={(e) => updateValue(index, e.target.value)}
        />
      ))}
      <p>Значения: {values.join(', ')}</p>
    </div>
  );
}
export default PrimeFormsArrayInputsBinding;
