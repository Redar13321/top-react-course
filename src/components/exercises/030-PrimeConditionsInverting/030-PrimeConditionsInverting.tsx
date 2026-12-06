function PrimeConditionsInverting() {
  const isBlocked = false;

  return (
    <div>
      {!isBlocked && <p>Доступ разрешён</p>}
      {isBlocked && <p>Доступ заблокирован</p>}
    </div>
  );
}
export default PrimeConditionsInverting;
