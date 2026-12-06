function PrimeJsxVariablesObjects() {
  const user = { name: 'Иван', age: 30 };
  return (
    <div>
      <div>016. PrimeJsxVariablesObjects</div>
      <p>Имя: {user.name}</p>
      <p>Возраст: {user.age}</p>
    </div>
  );
}
export default PrimeJsxVariablesObjects;
