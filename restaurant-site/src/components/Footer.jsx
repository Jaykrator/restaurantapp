export default function Footer() {
  return (
    <footer className='bg-gray-900 text-white mt-16'>
      <div className='mx-auto max-w-7xl px-4 lg:px-8 py-10 flex flex-col md:flex-row gap-6 md:items-center md:justify-between'>
        <div className='flex items-center gap-3'>
          <h1 className='text-xl font-bold'>Naija Bites 🍲</h1>
          <div>
            <div className='font-semibold'>NaijaBites</div>
            <div className='text-sm text-emerald-100'>
              Taste Lagos. Love Lagos.
            </div>
          </div>
        </div>
        <div className='text-sm'>
          12 Admiralty Way, Lekki Phase 1, Lagos • Open daily 11:00–23:00
        </div>
        <div className='flex gap-4 text-sm'>
          <a
            href='https://instagram.com'
            target='_blank'
            rel='noreferrer'
            className='hover:underline'
          >
            Instagram
          </a>
          <a
            href='https://x.com'
            target='_blank'
            rel='noreferrer'
            className='hover:underline'
          >
            Twitter
          </a>
          <a
            href='https://facebook.com'
            target='_blank'
            rel='noreferrer'
            className='hover:underline'
          >
            Facebook
          </a>
        </div>
      </div>
    </footer>
  );
}
