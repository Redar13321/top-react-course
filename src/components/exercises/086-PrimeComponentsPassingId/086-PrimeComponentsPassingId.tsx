function UserCard({ id }: { id: number }) {
  return <p>ID пользователя: {id}</p>;
}

function PrimeComponentsPassingId() {
  return <UserCard id={42} />;
}
export default PrimeComponentsPassingId;
