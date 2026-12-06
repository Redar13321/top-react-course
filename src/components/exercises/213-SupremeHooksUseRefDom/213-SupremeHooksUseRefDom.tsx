import { useRef } from 'react';

function SupremeHooksUseRefDom() {
  const divRef = useRef<HTMLDivElement>(null);

  const logContent = () => {
    console.log(divRef.current?.textContent);
  };

  return (
    <div>
      <div ref={divRef}>Содержимое</div>
      <button onClick={logContent}>Вывести в консоль</button>
    </div>
  );
}
export default SupremeHooksUseRefDom;
