import heroImg from '../assets/jollofhero.jpg';
import { Link } from 'react-router-dom';

export default function Home() {
  return (
    <div
      className='relative h-[80vh] bg-cover bg-center flex items-center justify-center'
      style={{ backgroundImage: `url(${heroImg})` }}
    >
      <div className='bg-black bg-opacity-50 p-8 rounded text-center'>
        <h1 className='text-4xl md:text-6xl text-white font-bold mb-4'>
          Experience the Taste of Nigeria
        </h1>
        <p className='text-gray-200 mb-6'>
          From smoky Jollof to pepper soup – we serve culture on a plate.
        </p>
        <Link
          to='/booking'
          className='bg-yellow-500 hover:bg-yellow-600 text-white px-6 py-3 rounded-md font-semibold'
        >
          Book a Table
        </Link>
      </div>
    </div>
  );
}
