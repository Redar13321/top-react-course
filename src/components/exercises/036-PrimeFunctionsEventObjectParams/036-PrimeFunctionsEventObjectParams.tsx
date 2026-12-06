function PrimeFunctionsEventObjectParams() {
  const handleClick = (id: number, event: React.MouseEvent) => {
    console.log('ID:', id, 'Цель:', event.currentTarget.tagName);
  };

  return (
    <button onClick={(e) => handleClick(42, e)}>Кнопка с параметром</button>
  );
}
export default PrimeFunctionsEventObjectParams;
