import { useState } from 'react';

function PrimeStatesReactivity() {
  const [text, setText] = useState('');

  return (
    <div>
      <input value={text} onChange={(e) => setText(e.target.value)} />
      <p>Вы ввели: {text}</p>
    </div>
  );
}
export default PrimeStatesReactivity;
