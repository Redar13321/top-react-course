import { useState } from 'react';

function PrimeFormsObjectInputsBinding() {
  const [form, setForm] = useState({ name: '', email: '' });

  const handleChange = (field: keyof typeof form, value: string) => {
    setForm((prev) => ({ ...prev, [field]: value }));
  };

  return (
    <div>
      <input
        placeholder="Имя"
        value={form.name}
        onChange={(e) => handleChange('name', e.target.value)}
      />
      <input
        placeholder="Email"
        value={form.email}
        onChange={(e) => handleChange('email', e.target.value)}
      />
      <p>
        {form.name} — {form.email}
      </p>
    </div>
  );
}
export default PrimeFormsObjectInputsBinding;
