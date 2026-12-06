function PrimeFunctionsHandlers() {
  const handleClick = () => {
    alert('Кнопка нажата!');
  };

  const handleMouseEnter = () => {
    console.log('Наведение на кнопку');
  };

  return (
    <div>
      <button onClick={handleClick} onMouseEnter={handleMouseEnter}>
        Нажми меня
      </button>
    </div>
  );
}
export default PrimeFunctionsHandlers;
