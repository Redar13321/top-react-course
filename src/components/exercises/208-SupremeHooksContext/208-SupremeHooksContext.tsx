import { createContext, useContext } from 'react';

const ThemeContext = createContext('light');

function Child() {
  const theme = useContext(ThemeContext);
  return <p>Тема: {theme}</p>;
}

function SupremeHooksContext() {
  return (
    <div>
      <Child />
      <ThemeContext.Provider value="dark">
        <Child />
      </ThemeContext.Provider>
    </div>
  );
}
export default SupremeHooksContext;
