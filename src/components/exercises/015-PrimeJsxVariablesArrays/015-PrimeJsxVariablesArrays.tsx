function PrimeJsxVariablesArrays() {
  const items = ['Яблоко', 'Банан', 'Апельсин'];
  return (
    <div>
      <div>015. PrimeJsxVariablesArrays</div>
      <ul>
        {items.map((item) => (
          <li key={item}>{item}</li>
        ))}
      </ul>
    </div>
  );
}
export default PrimeJsxVariablesArrays;
