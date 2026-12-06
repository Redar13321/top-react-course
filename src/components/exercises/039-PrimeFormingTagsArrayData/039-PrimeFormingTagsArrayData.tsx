function PrimeFormingTagsArrayData() {
  const arr = ['a', 'b', 'c', 'd', 'e'];

  return (
    <ul>
      {arr.map((i) => (
        <li>{i}</li>
      ))}
    </ul>
  );
}
export default PrimeFormingTagsArrayData;
