function PrimeConditionsReturn() {
  const isLoggedIn = false;

  if (isLoggedIn) {
    return <p>Добро пожаловать!</p>;
  }

  return <p>Пожалуйста, войдите в систему.</p>;
}
export default PrimeConditionsReturn;
