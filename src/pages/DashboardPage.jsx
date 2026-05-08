import { useNavigate } from 'react-router-dom'
import ProgressBar from '../components/ProgressBar'
import Swal from 'sweetalert2'

function DashboardPage() {
  const navigate = useNavigate()

  const user = JSON.parse(localStorage.getItem('user'))
  const completed =
    JSON.parse(localStorage.getItem('completed')) || []

  const totalMateri = 3

  const progress = Math.round(
    (completed.length / totalMateri) * 100
  )

  const handleLogout = async () => {
    const result = await Swal.fire({
      title: 'Logout?',
      text: 'Yakin ingin logout?',
      icon: 'warning',
      showCancelButton: true,
    })

    if (result.isConfirmed) {
      localStorage.removeItem('user')
      navigate('/login')
    }
  }

  return (
    <div className='min-h-screen bg-slate-100 p-6'>
      <div className='mx-auto max-w-4xl rounded-2xl bg-white p-8 shadow-lg'>
        <div className='mb-6 flex items-center justify-between'>
          <div>
            <h1 className='text-3xl font-bold'>Dashboard</h1>
            <p className='mt-2'>Nama Mahasiswa: {user?.name}</p>
          </div>

          <button
            onClick={handleLogout}
            className='rounded-lg bg-red-600 px-4 py-2 text-white'
          >
            Logout
          </button>
        </div>

        <div className='mb-4 flex justify-between'>
          <span>Progress Belajar</span>
          <span>{progress}%</span>
        </div>

        <ProgressBar progress={progress} />

        <button
          onClick={() => navigate('/admin/kelas')}
          className='mt-6 rounded-lg bg-blue-600 px-6 py-3 text-white'
        >
          Lanjutkan Belajar
        </button>
      </div>
    </div>
  )
}

export default DashboardPage
