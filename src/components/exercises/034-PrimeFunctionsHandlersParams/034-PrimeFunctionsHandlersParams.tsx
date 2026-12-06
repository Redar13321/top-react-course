function PrimeFunctionsHandlersParams() {
  const handleClick = (message: string) => {
    alert(message);
  };

  return (
    <div>
      <button onClick={() => handleClick('Первое сообщение')}>Кнопка 1</button>
      <button onClick={() => handleClick('Второе сообщение')}>Кнопка 2</button>
    </div>
  );
}
export default PrimeFunctionsHandlersParams;
