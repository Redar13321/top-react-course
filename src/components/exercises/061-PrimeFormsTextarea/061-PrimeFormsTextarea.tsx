import { useState } from 'react';

function PrimeFormsTextarea() {
  const [comment, setComment] = useState('');

  return (
    <div>
      <textarea
        value={comment}
        onChange={(e) => setComment(e.target.value)}
        rows={4}
      />
      <p>Комментарий: {comment}</p>
    </div>
  );
}
export default PrimeFormsTextarea;
