import galleryImages from '../data/galleryData';

export default function Gallery() {
  return (
    <div className='px-6 py-10'>
      <h2 className='text-3xl font-bold mb-6'>Gallery</h2>
      <div className='grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4'>
        {galleryImages.map((item) => (
          <img
            key={item.id}
            src={item.img} // ✅ use the img property from data
            alt={item.alt} // ✅ use alt text from data
            className='w-full h-60 object-cover rounded-md shadow-md'
          />
        ))}
      </div>
    </div>
  );
}
