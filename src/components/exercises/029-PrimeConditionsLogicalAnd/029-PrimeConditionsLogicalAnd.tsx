function PrimeConditionsLogicalAnd() {
  const hasError = true;

  return (
    <div>{hasError && <p style={{ color: 'red' }}>Произошла ошибка!</p>}</div>
  );
}
export default PrimeConditionsLogicalAnd;
