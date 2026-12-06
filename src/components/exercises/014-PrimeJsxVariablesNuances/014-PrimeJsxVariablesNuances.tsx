function PrimeJsxVariablesNuances() {
  const name = 'React';
  const version = 19;
  const sum = 2 + 3;
  const isActive = true;
  return (
    <div>
      <div>014. PrimeJsxVariablesNuances</div>

      <p>Привет, {name}!</p>
      <p>Версия: {version}</p>
      <p>2 + 3 = {sum}</p>
      <p>Активно: {String(isActive)}</p>
    </div>
  );
}
export default PrimeJsxVariablesNuances;
