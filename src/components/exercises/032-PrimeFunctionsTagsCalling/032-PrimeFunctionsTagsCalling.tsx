function PrimeFunctionsTagsCalling() {
  const getRandomNumber = () => Math.floor(Math.random() * 100);
  const square = (n: number) => n * n;

  return (
    <div>
      <p>Случайное число: {getRandomNumber()}</p>
      <p>Квадрат 7: {square(7)}</p>
    </div>
  );
}
export default PrimeFunctionsTagsCalling;
