import { useState } from 'react';

function Editor({
  value,
  onChange,
}: {
  value: string;
  onChange: (v: string) => void;
}) {
  return <input value={value} onChange={(e) => onChange(e.target.value)} />;
}

function PrimeComponentsEditingParentState() {
  const [text, setText] = useState('');

  return (
    <div>
      <Editor value={text} onChange={setText} />
      <p>Текст: {text}</p>
    </div>
  );
}
export default PrimeComponentsEditingParentState;
