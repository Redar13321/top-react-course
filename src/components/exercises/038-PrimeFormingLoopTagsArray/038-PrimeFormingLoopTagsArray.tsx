function PrimeFormingLoopTagsArray() {
  const numbers = [1, 2, 3, 4, 5];

  return (
    <div>
      {numbers.map((n) => (
        <span key={n}>{n} </span>
      ))}
    </div>
  );
}
export default PrimeFormingLoopTagsArray;
