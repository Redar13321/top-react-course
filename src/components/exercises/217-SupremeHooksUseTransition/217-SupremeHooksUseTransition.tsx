import { useState, useTransition } from 'react';

function SupremeHooksUseTransition() {
  const [isPending, startTransition] = useTransition();
  const [input, setInput] = useState('');
  const [list, setList] = useState<string[]>([]);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const value = e.target.value;
    setInput(value);

    startTransition(() => {
      const items = Array.from({ length: 1000 }, (_, i) => `${value} ${i}`);
      setList(items);
    });
  };

  return (
    <div>
      <input value={input} onChange={handleChange} />
      {isPending && <p>Загрузка…</p>}
      <ul>
        {list.slice(0, 5).map((item, i) => (
          <li key={i}>{item}</li>
        ))}
      </ul>
    </div>
  );
}
export default SupremeHooksUseTransition;
