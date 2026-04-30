import { NextResponse } from "next/server"
import bcrypt from "bcrypt"
import { prisma } from "@/lib/prisma"
import { SignJWT } from "jose"
import { cookies } from "next/headers"

export async function POST(req:Request) {
    try {
        const {email, password} = await req.json()

        const user = await prisma.user.findUnique({
            where: {email}
        })

        if (!user) {
            return NextResponse.json({
                message: "Pastikan masukan nama atau password yang benar!"
            }, {status: 400})
        }

        const isMatch = await bcrypt.compare(password, user.password)

        if (!isMatch) {
            return NextResponse.json({
                message: "Password salah!"
            }, {status: 400})
        }

        const secret = new TextEncoder().encode(process.env.JWT_SECRET)
        const token = await new SignJWT({ id: user.id, email: user.email })
            .setProtectedHeader({alg: 'HS256'})
            .setIssuedAt()
            .setExpirationTime('7d')
            .sign(secret)

        const res = NextResponse.json({
            message: "Login berhasil!"
        }, {status: 201})

        res.cookies.set("auth_token", token, {
            httpOnly: true,
            secure: process.env.NODE_ENV === "production",
            sameSite: "lax",
            path: "/"
        })

        return res
    } catch (error:any) {
        console.error(error.message)
        return NextResponse.json({message: error.message}, {status: 500})
    }
}