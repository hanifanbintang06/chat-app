'use client'

import Link from "next/link"
import { useRouter } from "next/navigation"
import { useState } from "react"

export default function SignUp() {
    const router = useRouter()
    const [email, setEmail] = useState('')
    const [message, setMessage] = useState('')
    const [status,setStatus] = useState<'idle' | 'loading' | 'success' | 'error'>('idle')

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault()
        setStatus('loading')
        setMessage('')

        try{
            const res = await fetch('api/signup/send-otp', {
                method: 'POST',
                headers: { 'content-Type': 'application/json' },
                body: JSON.stringify({email})
            })

            const result = await res.json()

            if (res.ok) {
                setStatus('success')
                setMessage(result.message)
                sessionStorage.setItem("user_email", email)
                setEmail('')
                setTimeout(() => {
                    router.push(`/signup/verify`)
                }, 2000)
            } else {
                setStatus('error')
                setMessage(result.message)
            }
        } catch(err) {
            setStatus('error')
            setMessage('Terjadi kesalahan saat input')
        }
    }
    return(
        <div className="w-full h-screen flex justify-center items-center">
            <form onSubmit={handleSubmit} className="w-96 rounded-xl border border-gray-600 flex flex-col py-10  items-center gap-8">
                <h1 className="text-xl font-semibold">Buat Akun!</h1>
                <input type="email" onChange={(e) => setEmail(e.target.value)} placeholder="Masukan email..." required className="border border-gray-400 w-64 px-4 py-2 rounded-md" />
                <div className="flex flex-col gap-4 items-center">
                    <button type="submit" disabled={status == 'loading'} className="justify-center flex w-64 py-2 bg-black text-white rounded-md">{status === 'loading' ? 'Upload...' : 'Upload'}</button>
                    {message && (
                    <p className={`text-xs mt-2 font-medium ${
                        status === 'success' ? 'text-green-600' : 'text-red-500'
                        }`}>
                        {message.toUpperCase()}
                        </p>
                    )}
                    <Link href={`/signin`} className="hover:underline">Sudah punya akun</Link>
                </div>
            </form>
        </div>
    )
}