function PrimeFormingArrayKeys() {
  const arr = ['a', 'b', 'c', 'd', 'e'];

  const res = arr.map((item, index) => <p key={index}>{item}</p>);
  return <div>{res}</div>;
}
export default PrimeFormingArrayKeys;
