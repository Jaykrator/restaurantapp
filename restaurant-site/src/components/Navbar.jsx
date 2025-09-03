import { Link } from 'react-router-dom';

export default function Navbar() {
  return (
    <nav className='bg-[#1a1a1a] text-white px-6 py-4 flex justify-between items-center'>
      <h1 className='text-xl font-bold'>Naija Bites 🍲</h1>
      <div className='space-x-6'>
        <Link to='/'>Home</Link>
        <Link to='/menu'>Menu</Link>
        <Link to='/booking'>Booking</Link>
        <Link to='/gallery'>Gallery</Link>
      </div>
    </nav>
  );
}
