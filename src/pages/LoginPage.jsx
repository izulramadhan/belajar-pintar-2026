import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import toast, { Toaster } from 'react-hot-toast'

function LoginPage() {
  const navigate = useNavigate()

  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')

  const handleLogin = (e) => {
    e.preventDefault()

    if (
      email === 'mahasiswa@kampus.ac.id' &&
      password === '123456'
    ) {
      localStorage.setItem(
        'user',
        JSON.stringify({
          name: 'Budi Santoso',
          email,
        })
      )

      toast.success('Login berhasil')

      setTimeout(() => {
        navigate('/admin/dashboard')
      }, 1000)
    } else {
      alert('Email atau password salah')
    }
  }

  return (
    <div className='flex min-h-screen items-center justify-center bg-slate-100'>
      <Toaster />

      <form
        onSubmit={handleLogin}
        className='w-full max-w-md rounded-2xl bg-white p-8 shadow-lg'
      >
        <h1 className='mb-6 text-center text-3xl font-bold'>
          Belajar Pintar
        </h1>

        <input
          type='email'
          placeholder='Email'
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          className='mb-4 w-full rounded-lg border p-3'
        />

        <input
          type='password'
          placeholder='Password'
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          className='mb-4 w-full rounded-lg border p-3'
        />

        <button className='w-full rounded-lg bg-blue-600 py-3 text-white'>
          Login
        </button>
      </form>
    </div>
  )
}

export default LoginPage
