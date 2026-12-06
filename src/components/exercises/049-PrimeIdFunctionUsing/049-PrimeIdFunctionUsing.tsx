import id from '../id';

function PrimeIdFunctionUsing() {
  const prods = [
    { id: id(), name: 'product1', cost: 100 },
    { id: id(), name: 'product2', cost: 200 },
    { id: id(), name: 'product3', cost: 300 },
  ];
  return (
    <table>
      <thead>
        <tr>
          <td>name</td>
          <td>cost</td>
        </tr>
      </thead>
      <tbody>
        {prods.map((prod) => (
          <tr key={prod.id}>
            <td>{prod.name}</td>
            <td>{prod.cost}</td>
          </tr>
        ))}
      </tbody>
    </table>
  );
}
export default PrimeIdFunctionUsing;
