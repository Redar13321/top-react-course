import { useState } from 'react';

function PrimeFormsInputSeveral() {
  const [firstName, setFirstName] = useState('');
  const [lastName, setLastName] = useState('');

  return (
    <div>
      <input
        placeholder="Имя"
        value={firstName}
        onChange={(e) => setFirstName(e.target.value)}
      />
      <input
        placeholder="Фамилия"
        value={lastName}
        onChange={(e) => setLastName(e.target.value)}
      />
      <p>
        {firstName} {lastName}
      </p>
    </div>
  );
}
export default PrimeFormsInputSeveral;
