import { useState } from 'react';

function PrimeComponentsModesViaStates() {
  const [mode, setMode] = useState<'view' | 'edit'>('view');

  return (
    <div>
      {mode === 'view' ? (
        <p>Режим просмотра</p>
      ) : (
        <input defaultValue="Редактирование" />
      )}
      <button onClick={() => setMode(mode === 'view' ? 'edit' : 'view')}>
        Переключить режим
      </button>
    </div>
  );
}
export default PrimeComponentsModesViaStates;
