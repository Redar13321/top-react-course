import { useState, useMemo } from 'react';

function SupremeHooksApiMemo() {
  const [userId, setUserId] = useState(1);

  const user = useMemo(() => {
    return { id: userId, name: `User ${userId}` };
  }, [userId]);

  return (
    <div>
      <p>
        {user.id}: {user.name}
      </p>
      <button onClick={() => setUserId((id) => id + 1)}>Следующий</button>
    </div>
  );
}
export default SupremeHooksApiMemo;
