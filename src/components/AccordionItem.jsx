function AccordionItem({
  item,
  active,
  onToggle,
  onComplete,
  completed,
  onAsk,
}) {
  return (
    <div className='rounded-xl border'>
      <button
        onClick={() => onToggle(item.id)}
        className='flex w-full items-center justify-between bg-gray-100 p-4'
      >
        <h2 className='font-bold'>{item.title}</h2>
        <span>{active ? '-' : '+'}</span>
      </button>

      {active && (
        <div className='space-y-4 p-4'>
          <p>{item.description}</p>

          <div className='flex gap-3'>
            <button
              onClick={() => onComplete(item.id)}
              className='rounded-lg bg-green-600 px-4 py-2 text-white'
            >
              {completed ? 'Selesai' : 'Tandai Selesai'}
            </button>

            <button
              onClick={() => onAsk(item)}
              className='rounded-lg bg-blue-600 px-4 py-2 text-white'
            >
              Tanya Dosen
            </button>
          </div>
        </div>
      )}
    </div>
  )
}

export default AccordionItem
