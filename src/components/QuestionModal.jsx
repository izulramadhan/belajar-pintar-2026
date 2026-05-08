import { useState } from 'react'
import toast from 'react-hot-toast'

function QuestionModal({ materi, onClose }) {
  const [question, setQuestion] = useState('')

  const handleSubmit = () => {
    toast.success('Pertanyaan berhasil dikirim')
    onClose()
  }

  return (
    <div className='fixed inset-0 flex items-center justify-center bg-black/50'>
      <div className='w-full max-w-lg rounded-2xl bg-white p-6'>
        <h2 className='mb-4 text-2xl font-bold'>
          Tanya Dosen - {materi.title}
        </h2>

        <textarea
          rows='5'
          value={question}
          onChange={(e) => setQuestion(e.target.value)}
          className='w-full rounded-xl border p-3'
        />

        <div className='mt-4 flex justify-end gap-3'>
          <button
            onClick={onClose}
            className='rounded-lg bg-gray-300 px-4 py-2'
          >
            Tutup
          </button>

          <button
            onClick={handleSubmit}
            className='rounded-lg bg-blue-600 px-4 py-2 text-white'
          >
            Kirim
          </button>
        </div>
      </div>
    </div>
  )
}

export default QuestionModal
