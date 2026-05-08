function ProgressBar({ progress }) {
  return (
    <div className='h-4 w-full rounded-full bg-gray-300'>
      <div
        className='h-full rounded-full bg-blue-600 transition-all'
        style={{ width: `${progress}%` }}
      ></div>
    </div>
  )
}

export default ProgressBar
