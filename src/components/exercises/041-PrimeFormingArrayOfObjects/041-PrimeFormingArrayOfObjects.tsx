function PrimeFormingArrayOfObjects() {
  const users = [
    { name: 'user1', surn: 'surn1', age: 30 },
    { name: 'user2', surn: 'surn2', age: 31 },
    { name: 'user3', surn: 'surn3', age: 32 },
  ];

  return (
    <div>
      {users.map((user) => (
        <p key={user.surn}>
          <span>{user.name}</span>:<span>{user.age}</span>
        </p>
      ))}
    </div>
  );
}
export default PrimeFormingArrayOfObjects;
