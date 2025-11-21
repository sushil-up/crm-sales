'use client' // Error components must be Client Components
 
 
export default function Error({ error, reset }) {

 
  return (
    <div className='text-center p-56' >
      <h1 className='text-red-600 text-3xl' >
       {error.message}
      </h1>
      <button
        onClick={
          // Attempt to recover by trying to re-render the segment
          () => reset()
        }
      >
        Try again
      </button>
    </div>
  )
}