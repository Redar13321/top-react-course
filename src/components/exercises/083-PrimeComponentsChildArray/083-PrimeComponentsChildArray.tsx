function Child({ text }: { text: string }) {
  return <li>{text}</li>;
}

function PrimeComponentsChildArray() {
  return (
    <ul>
      {['Один', 'Два', 'Три'].map((item, i) => (
        <Child key={i} text={item} />
      ))}
    </ul>
  );
}
export default PrimeComponentsChildArray;
