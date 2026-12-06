type GreetingProps = { name: string };

export function Greeting({ name }: GreetingProps) {
  return <p>Привет, {name}!</p>;
}
function PrimeComponentsProps() {
  return (
    <div>
      <Greeting name="Алиса" />
      <Greeting name="Боб" />
    </div>
  );
}
export default PrimeComponentsProps;
