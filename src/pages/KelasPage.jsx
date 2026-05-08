import { useState } from 'react'
import dummyData from '../utils/dummyData'
import AccordionItem from '../components/AccordionItem'
import ProgressBar from '../components/ProgressBar'
import QuestionModal from '../components/QuestionModal'

function KelasPage() {
  const [activeAccordion, setActiveAccordion] = useState(null)

  const [completed, setCompleted] = useState(
    JSON.parse(localStorage.getItem('completed')) || []
  )

  const [selectedMateri, setSelectedMateri] = useState(null)

  const handleToggle = (id) => {
    setActiveAccordion(activeAccordion === id ? null : id)
  }

  const handleComplete = (id) => {
    if (!completed.includes(id)) {
      const updated = [...completed, id]

      setCompleted(updated)

      localStorage.setItem(
        'completed',
        JSON.stringify(updated)
      )
    }
  }

  const progress = Math.round(
    (completed.length / dummyData.length) * 100
  )

  return (
    <div className='min-h-screen bg-slate-100 p-6'>
      <div className='mx-auto max-w-5xl rounded-2xl bg-white p-8 shadow-lg'>
        <h1 className='mb-6 text-3xl font-bold'>
          Modul Pembelajaran
        </h1>

        <div className='mb-6'>
          <div className='mb-2 flex justify-between'>
            <span>Progress</span>
            <span>{progress}%</span>
          </div>

          <ProgressBar progress={progress} />
        </div>

        <div className='space-y-4'>
          {dummyData.map((item) => (
            <AccordionItem
              key={item.id}
              item={item}
              active={activeAccordion === item.id}
              onToggle={handleToggle}
              onComplete={handleComplete}
              completed={completed.includes(item.id)}
              onAsk={setSelectedMateri}
            />
          ))}
        </div>
      </div>

      {selectedMateri && (
        <QuestionModal
          materi={selectedMateri}
          onClose={() => setSelectedMateri(null)}
        />
      )}
    </div>
  )
}

export default KelasPage
