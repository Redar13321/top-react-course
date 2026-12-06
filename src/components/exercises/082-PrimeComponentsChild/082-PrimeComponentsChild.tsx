import { Greeting } from '../081-PrimeComponentsProps/081-PrimeComponentsProps';

function PrimeComponentsChild() {
  const alice = 'Алиса';
  const bob = 'Боб';
  return (
    <div>
      <Greeting name={alice} />
      <Greeting name={bob} />
    </div>
  );
}
export default PrimeComponentsChild;
