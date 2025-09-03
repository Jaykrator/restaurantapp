import { useState } from 'react';
import menuData from '../data/MenuData';

export default function Menu() {
  const [category, setCategory] = useState('all');

  const filteredMenu =
    category === 'all'
      ? menuData
      : menuData.filter((item) => item.category === category);

  return (
    <div className='px-6 py-10'>
      <h2 className='text-3xl font-bold mb-6'>Our Menu</h2>
      <div className='flex gap-4 mb-6 flex-wrap'>
        {['all', 'starters', 'mains', 'desserts', 'drinks'].map((cat) => (
          <button
            key={cat}
            onClick={() => setCategory(cat)}
            className={`px-4 py-2 rounded-md ${
              category === cat
                ? 'bg-yellow-500 text-white'
                : 'bg-gray-200 text-gray-800'
            }`}
          >
            {cat.charAt(0).toUpperCase() + cat.slice(1)}
          </button>
        ))}
      </div>

      <div className='grid grid-cols-1 md:grid-cols-3 gap-6'>
        {filteredMenu.map((item, i) => (
          <div
            key={i}
            className='bg-white shadow-lg rounded-md overflow-hidden'
          >
            <img
              src={item.src}
              alt={item.name}
              className='h-48 w-full object-cover'
            />
            <div className='p-4'>
              <h3 className='text-lg font-bold'>{item.name}</h3>
              <p className='text-gray-600'>{item.price}</p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
