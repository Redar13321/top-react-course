import { useState } from 'react';

function ChildInput({
  value,
  onChange,
}: {
  value: string;
  onChange: (v: string) => void;
}) {
  return <input value={value} onChange={(e) => onChange(e.target.value)} />;
}

function PrimeConceptsLiftingStateUp() {
  const [shared, setShared] = useState('');

  return (
    <div>
      <ChildInput value={shared} onChange={setShared} />
      <p>Общее значение: {shared}</p>
    </div>
  );
}
export default PrimeConceptsLiftingStateUp;
