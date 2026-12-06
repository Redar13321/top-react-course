export function Child() {
  return <p>Дочерний компонент</p>;
}
function PrimeComponentsUsing() {
  return (
    <div>
      <h1>Родитель</h1>
      <Child />
    </div>
  );
}
export default PrimeComponentsUsing;
