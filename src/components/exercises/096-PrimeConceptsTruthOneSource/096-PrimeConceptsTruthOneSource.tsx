import { useState } from 'react';

function PrimeConceptsTruthOneSource() {
  const [data] = useState({ name: 'Единый источник', version: 1 });

  return (
    <div>
      <p>{data.name}</p>
      <p>Версия: {data.version}</p>
    </div>
  );
}
export default PrimeConceptsTruthOneSource;
