import { prisma } from "@/lib/prisma"
import { NextResponse } from "next/server"

export async function POST(req:Request) {
    try {
        const { token, email } = await req.json()

        const verification = await prisma.verificationToken.findFirst({
            where: {token, email}
        })

        if (!verification) {
            return NextResponse.json({ message: "Token atau email salah!" }, {status: 400})
        }

        if (new Date() > verification.expiresAt) {
            return NextResponse.json({ message: "Token sudah kadaluarsa!" }, {status: 400})
        }

        await prisma.verificationToken.update({
            where: {email: email},
            data: {isVerified: true}
        })

        return NextResponse.json({
            message: "Verifikasi berhasil!",
        }, { status: 201 })
    } catch(error:any) {
        console.error("DETAIL ERROR API:", error); // Munculkan di terminal VS Code
        return NextResponse.json({ message: error.message || "Terjadi Error" }, { status: 500 }); 
    }
}