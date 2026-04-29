'use client'

import Link from "next/link";
import { useRouter } from "next/navigation";
import { FormEvent, useEffect, useState } from "react";

export default function Verify() {
    const router = useRouter()
    const [email, setEmail] = useState('')
    const [token, setToken] = useState('')
    const [message, setMessage] = useState('')
    const [status,setStatus] = useState<'idle' | 'loading' | 'success' | 'error'>('idle')

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault()
        setStatus('loading')
        setMessage('')

        try {
            const res = await fetch('/api/signup/verify', {
                method: 'POST',
                headers: {'content-Type': 'application/json'},
                body: JSON.stringify({token, email})
            })

            const result = await res.json()

            if (res.ok) {
                setStatus('success')
                setMessage(result.message)
                setToken('')
                setTimeout(() => {
                    router.push(`/signup/createpassword`)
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

    useEffect(() => {
        const savedEmail = sessionStorage.getItem("user_email")
        if (savedEmail) setEmail(savedEmail)
    }, [])
    return(
        <div className="w-full h-screen flex justify-center items-center">
            <form onSubmit={handleSubmit} className="w-96 rounded-xl border border-gray-600 flex flex-col py-10  items-center gap-8">
                <h1 className="text-xl font-semibold">Verifikasi Akun!</h1>
                <p className="w-64 text-center">Kode otp sudah dikirim untuk email {email}</p>
                <input type="text" onChange={(e) => setToken(e.target.value)} placeholder="Masukan kode otp..." className="border border-gray-400 w-64 px-4 py-2 rounded-md" />
                <button type="submit" disabled={status == 'loading'} className="flex justify-center w-64 py-2 bg-black text-white rounded-md">
                    {status == 'loading' ? 'Memeriksa...' : 'Lanjut'}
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