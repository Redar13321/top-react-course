function PrimeFunctionsIntro() {
  const greet = (name: string) => `Привет, ${name}!`;

  return (
    <div>
      <p>{greet('Мир')}</p>
      <p>{greet('React')}</p>
    </div>
  );
}
export default PrimeFunctionsIntro;
