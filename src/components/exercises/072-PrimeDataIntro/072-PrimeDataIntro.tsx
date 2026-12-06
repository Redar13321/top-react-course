function PrimeDataIntro() {
  const data = ['Элемент 1', 'Элемент 2', 'Элемент 3'];

  return (
    <ul>
      {data.map((item, index) => (
        <li key={index}>{item}</li>
      ))}
    </ul>
  );
}
export default PrimeDataIntro;
