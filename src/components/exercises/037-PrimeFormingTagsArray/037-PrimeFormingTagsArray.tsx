function PrimeFormingTagsArray() {
  const items = ['Первый', 'Второй', 'Третий'];

  return (
    <ul>
      {items.map((item, index) => (
        <li key={index}>{item}</li>
      ))}
    </ul>
  );
}
export default PrimeFormingTagsArray;
