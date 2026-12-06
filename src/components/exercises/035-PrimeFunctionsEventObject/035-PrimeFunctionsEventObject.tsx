function PrimeFunctionsEventObject() {
  const handleClick = (event: React.MouseEvent<HTMLButtonElement>) => {
    console.log('Координаты клика:', event.clientX, event.clientY);
  };

  return <button onClick={handleClick}>Кликни меня</button>;
}
export default PrimeFunctionsEventObject;
