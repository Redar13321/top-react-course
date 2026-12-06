import { useState } from 'react';

function PrimeFormsInputFunction() {
  const [text, setText] = useState('');

  const handleChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    setText(event.target.value.toUpperCase());
  };

  return (
    <div>
      <input value={text} onChange={handleChange} />
      <p>{text}</p>
    </div>
  );
}
export default PrimeFormsInputFunction;
