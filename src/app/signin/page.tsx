'use client'

import Image from "next/image";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useState } from "react";
import InputText from "../components/inputText/page";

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
    <div className="w-full h-screen flex flex-row">
      <div className="w-1/3 h-full bg-gray-400"></div>
      <div className="w-full h-full flex justify-center items-center">
        <form onSubmit={handleSubmit} className="w-96 flex flex-col py-10  items-center gap-8">
          <div className="w-full flex flex-col gap-3 items-center">
            <h1 className="text-3xl font-semibold">Selamat datang kembali!</h1>
            <p className="text-center text-gray-400 text-md">Masuk ke dunia perkembangan obrolan digital antar individu.</p>
          </div>
          <div className="w-full flex flex-col gap-3">
            <InputText onChange={setEmail} type="text" placeholder="Masukan email..."/>
            <InputText onChange={setPassword} type="text" placeholder="Masukan sandi..."/>
          </div>
          <div className="w-full flex flex-col gap-3 items-center">
            <button type="submit" disabled={status == 'loading'} className="w-full cursor-pointer py-3 bg-black text-white rounded-full">
              {status == 'loading' ? 'Masuk...' : 'Masuk'}
            </button>
            <span className="flex flex-row gap-1 text-center text-gray-400">
              <p>Belum memiliki akun?</p>
              <Link href={`/signup`} className=" text-black w-fit hover:underline">Buat akun</Link>
            </span>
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
    </div>
  );
}
