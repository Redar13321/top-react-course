import { createContext, useContext } from 'react';

const UserContext = createContext({ name: 'Гость' });

function Profile() {
  const user = useContext(UserContext);
  return <p>Пользователь: {user.name}</p>;
}

function SupremeHooksUseContext() {
  return (
    <UserContext.Provider value={{ name: 'Админ' }}>
      <Profile />
    </UserContext.Provider>
  );
}
export default SupremeHooksUseContext;
