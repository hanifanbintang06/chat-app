'use client'

import Image from "next/image";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useState } from "react";

export default function Login() {
  const router = useRouter()
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [message, setMessage] = useState('')
  const [status, setStatus] = useState<'idle' | 'loading' | 'success' | 'error'>('idle')

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setStatus('loading')
    setMessage('')

    try {
      const res = await fetch('/api/signin', {
        method: "POST",
        headers: {'content-Type': 'aplication.json'},
        body: JSON.stringify({email, password})
      })

      const result = await res.json()

      if (res.ok) {
        setStatus('success')
        setMessage(result.message)
        setEmail('')
        setPassword('')
        setTimeout(() => {
          router.push(`/user/chatlist`)
        }, 2000)
        router.refresh()
      } else {
        setStatus('error')
        setMessage(result.message)
      }
    } catch (err) {
      setStatus('error')
      setMessage('Terjadi kesalahan!')
    }
  }
  return (
    <div className="w-full h-screen flex justify-center items-center">
      <form onSubmit={handleSubmit} className="w-96 rounded-xl border border-gray-600 flex flex-col py-10  items-center gap-8">
        <h1 className="text-xl font-semibold">Masuk ke Akun!</h1>
        <div className="flex flex-col gap-6">
          <input onChange={(e) => setEmail(e.target.value)} type="text" placeholder="Masukan email..." className="border border-gray-400 w-64 px-4 py-2 rounded-md" />
          <input onChange={(e) => setPassword(e.target.value)} type="text" placeholder="Masukan sandi..." className="border border-gray-400 w-64 px-4 py-2 rounded-md" />
        </div>
        <div className="flex flex-col gap-4 items-center">
          <button type="submit" disabled={status == 'loading'} className="w-64 py-2 bg-black text-white rounded-md">
            {status == 'loading' ? 'Masuk...' : 'Masuk'}
          </button>
          <Link href={`/signup`} className="w-fit hover:underline">Buat akun</Link>
            {message && (
            <p className={`text-xs mt-2 font-medium ${
              status === 'success' ? 'text-green-600' : 'text-red-500'
              }`}>
              {message.toUpperCase()}
            </p>
          )}
        </div>
      </form>
    </div>
  );
}
