import { prisma } from "@/lib/prisma"
import { NextResponse } from "next/server"
import bcrypt from 'bcrypt'

export async function POST(req: Request) {
    try {
        const {email, name, password} = await req.json()

        const hashPassword = async (plainPass: string) => {
            const saltRounds = 10
            const hashedPassword = await bcrypt.hash(plainPass, saltRounds)
            return hashedPassword
        }

        if (!password) {
            return NextResponse.json({message: 'masukan password'} , {status: 400})
        }

        const exist = await prisma.user.findFirst({
            where: {email}
        })

        if (exist) {
            return NextResponse.json({message: "Akun sudah ada!"}, {status: 400})
        }

        const acc = await prisma.verificationToken.findFirst({
            where: {email}
        })

        if (acc?.isVerified != true) {
            return NextResponse.json({message: "Akun belum terverifikasi"}, {status: 400})
        }

        const hashedPassword = await hashPassword(password)

        await prisma.$transaction([
            prisma.user.create({
                data: {
                    email: email,
                    password: hashedPassword, 
                    name: name
                }
            }),
            prisma.verificationToken.delete({
                where: {email: email}
            })
        ])

        return NextResponse.json(
            {message: "Akun berhasil dibuat!"}, {status: 201}
        )
    } catch (error: any) {
        console.error(error)
        return NextResponse.json({message: error.message || "Terjadi error"}, {status: 500})
    }
}