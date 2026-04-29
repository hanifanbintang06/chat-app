import { NextResponse } from "next/server"
import bcrypt from "bcrypt"
import { prisma } from "@/lib/prisma"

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

        return NextResponse.json({
            message: "Login berhasil!"
        }, {status: 201})
    } catch (error:any) {
        console.error(error.message)
        return NextResponse.json({message: error.message}, {status: 500})
    }
}