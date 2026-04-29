'use client'

import { useRouter } from "next/navigation"
import { useEffect, useState } from "react"

export default function CreatePassword() {
  const [email, setEmail] = useState('')
  const [name, setName] = useState('')
  const [password, setPassword] = useState('')
  const [cekpass, setCekpass] = useState('')
  const router = useRouter()
  const [message, setMessage] = useState('')
  const [status,setStatus] = useState<'idle' | 'loading' | 'success' | 'error'>('idle')

  useEffect(() => {
    const savedEmail = sessionStorage.getItem("user_email")
    if (savedEmail) setEmail(savedEmail)
    setName(email.split('@')[0])
  }, [email])

  const handleSubmit = async function(e: React.FormEvent) {
    e.preventDefault()
    setMessage('')
    setStatus('loading')

    if (password != cekpass) {
      setMessage('Password berbeda')
      setStatus('error')
    } else {
      try {
        const res = await fetch('/api/signup/createpassword', {
          method: 'POST',
          headers: {'content-Type': 'aplication.json'},
          body: JSON.stringify({email, name, password})
        })

        const result = await res.json()

        if (res.ok) {
          setStatus('success')
          setMessage(result.message)
          sessionStorage.clear()
          setTimeout(() => {
            router.push(`/signin`)
          }, 2000)
        } else {
          setStatus('error')
          setMessage(result.message)
        }
      } catch (err) {
        setStatus('error')
        setMessage('Terjadi kesalahan saat input')
      }
    }
  }
  return(
  <div className="w-full h-screen flex justify-center items-center">
    <form onSubmit={handleSubmit} className="w-96 rounded-xl border border-gray-600 flex flex-col py-10  items-center gap-8">
      <h1 className="text-xl font-semibold">Buat Akun Anda!</h1>
        <input type="text" onChange={(e) => setName(e.target.value)} placeholder="Masukan nama..." value={name} className="border border-gray-400 w-64 px-4 py-2 rounded-md" />
      <div className="flex flex-col gap-6">
        <input type="text" onChange={(e) => setPassword(e.target.value)} placeholder="Masukan sandi..." className="border border-gray-400 w-64 px-4 py-2 rounded-md" />
        <input type="text" onChange={(e) => setCekpass(e.target.value)} placeholder="Konfirmasi sandi..." className="border border-gray-400 w-64 px-4 py-2 rounded-md" />
      </div>
      <button type="submit" disabled={status == 'loading'} className="w-64 py-2 bg-black text-white rounded-md">
        {status == 'loading' ? "Sedang upload..." : "Upload"}
      </button>
        {message && (
          <p className={`text-xs mt-2 font-medium ${
            status === 'success' ? 'text-green-600' : 'text-red-500'
            }`}>
            {message.toUpperCase()}
          </p>
        )}
    </form>
  </div>
  )
}