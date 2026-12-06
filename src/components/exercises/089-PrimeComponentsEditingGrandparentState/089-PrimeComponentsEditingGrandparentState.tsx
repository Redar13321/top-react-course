import { useState } from 'react';

function GrandChild({ onUpdate }: { onUpdate: (v: string) => void }) {
  return <button onClick={() => onUpdate('Новое значение')}>Обновить</button>;
}

function Middle({ onUpdate }: { onUpdate: (v: string) => void }) {
  return <GrandChild onUpdate={onUpdate} />;
}

function PrimeComponentsEditingGrandparentState() {
  const [value, setValue] = useState('Исходное');

  return (
    <div>
      <p>{value}</p>
      <Middle onUpdate={setValue} />
    </div>
  );
}
export default PrimeComponentsEditingGrandparentState;
