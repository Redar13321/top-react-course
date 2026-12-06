function PrimeConditionsShow() {
  const isVisible = true;
  return (
    <div>
      <div>026. PrimeConditionsShow</div>
      {isVisible && <p>Этот элемент виден.</p>}
      {!isVisible && <p>Этот элемент скрыт.</p>}
    </div>
  );
}
export default PrimeConditionsShow;
