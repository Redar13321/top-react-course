function Item({ value }: { value: number }) {
  return <div>{value}</div>;
}
function PrimeComponentsChildLoop() {
  return (
    <div>
      {[1, 2, 3, 4].map((n) => (
        <Item key={n} value={n} />
      ))}
    </div>
  );
}
export default PrimeComponentsChildLoop;
