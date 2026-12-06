import { useRef } from 'react';

function SupremeHooksUseRef() {
  const inputRef = useRef<HTMLInputElement>(null);

  const focusInput = () => {
    inputRef.current?.focus();
  };

  return (
    <div>
      <input ref={inputRef} />
      <button onClick={focusInput}>Фокус</button>
    </div>
  );
}
export default SupremeHooksUseRef;
