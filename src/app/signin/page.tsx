'use client'

import Image from "next/image";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useState } from "react";
import InputText from "../components/inputText/page";

interface FormState {
  email: string;
  password: string;
  message: string;
  status: 'idle' | 'loading' | 'success' | 'error';
}

export default function Login() {
  const router = useRouter()
  const [form, setForm] = useState<FormState>({
    email: '',
    password: '',
    message: '',
    status: 'idle',
  });

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setForm(prev => ({...prev, status: 'loading', message: ''}))

    console.log(form.email, form.password)
    try {
      const res = await fetch('/api/signin', {
        method: "POST",
        headers: {'content-Type': 'application/json'},
        body: JSON.stringify({email: form.email, password: form.password})
      })

      const result = await res.json()

      if (res.ok) {
        setForm({
          status: 'success',
          message: result.message,
          email: '',
          password: ''
        })
        setTimeout(() => {
          router.push(`/user/chatlist`)
        }, 1000)
        router.refresh()
      } else {
        setForm(prev => ({...prev,
          status: 'error',
          message: result.message
        }))
      }
    } catch (err) {
        setForm(prev => ({...prev,
          status: 'error',
          message: 'Terjadi Kesalahan'
        }))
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
            <InputText onChange={(value) => setForm(prev => ({...prev, email: value}))} type="text" placeholder="Masukan email..."/>
            <InputText onChange={(value) => setForm(prev => ({...prev, password: value}))} type="text" placeholder="Masukan sandi..."/>
          </div>
          <div className="w-full flex flex-col gap-3 items-center">
            <button type="submit" disabled={form.status == 'loading'} className="w-full cursor-pointer py-3 bg-black text-white rounded-full">
              {form.status == 'loading' ? 'Masuk...' : 'Masuk'}
            </button>
            <span className="flex flex-row gap-1 text-center text-gray-400">
              <p>Belum memiliki akun?</p>
              <Link href={`/signup`} className=" text-black w-fit hover:underline">Buat akun</Link>
            </span>
              {form.message && (
              <p className={`text-xs mt-2 font-medium ${
                form.status === 'success' ? 'text-green-600' : 'text-red-500'
                }`}>
                {form.message.toUpperCase()}
              </p>
            )}
          </div>
        </form>
      </div>
    </div>
  );
}
