import { useState } from 'react';

export default function Booking() {
  const [form, setForm] = useState({
    name: '',
    date: '',
    time: '',
    guests: '',
  });
  const [error, setError] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!form.name || !form.date || !form.time || !form.guests) {
      setError('Please fill in all fields.');
      return;
    }
    alert('Booking submitted successfully!');
    setForm({ name: '', date: '', time: '', guests: '' });
    setError('');
  };

  return (
    <div className='px-6 py-10'>
      <h2 className='text-3xl font-bold mb-6'>Book a Table</h2>
      {error && <p className='text-red-500 mb-4'>{error}</p>}
      <form onSubmit={handleSubmit} className='space-y-4 max-w-md'>
        <input
          type='text'
          placeholder='Full Name'
          className='w-full p-3 border rounded-md'
          value={form.name}
          onChange={(e) => setForm({ ...form, name: e.target.value })}
        />
        <input
          type='date'
          className='w-full p-3 border rounded-md'
          value={form.date}
          onChange={(e) => setForm({ ...form, date: e.target.value })}
        />
        <input
          type='time'
          className='w-full p-3 border rounded-md'
          value={form.time}
          onChange={(e) => setForm({ ...form, time: e.target.value })}
        />
        <input
          type='number'
          placeholder='Number of Guests'
          className='w-full p-3 border rounded-md'
          value={form.guests}
          onChange={(e) => setForm({ ...form, guests: e.target.value })}
        />
        <button
          type='submit'
          className='bg-yellow-500 hover:bg-yellow-600 text-white px-6 py-3 rounded-md'
        >
          Reserve Now
        </button>
      </form>
    </div>
  );
}
