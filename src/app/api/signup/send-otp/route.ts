import { NextResponse } from "next/server";
import {prisma} from "@/lib/prisma";
import nodemailer from "nodemailer"

export async function POST(req:Request) {
    try {
        const { email } = await req.json()

        if (!email) {
            return NextResponse.json({ message: "Email wajib diisi" }, { status: 400 })
        }

        await prisma.verificationToken.deleteMany({
            where: {
                expiresAt: {
                    lt: new Date()
                }
            }
        })

        const existAcc = await prisma.user.findUnique({
            where: {email}
        })

        if (existAcc) {
            return NextResponse.json({
                message: "Akun sudah ada!"
            }, {status: 400})
        }

        const existingUser = await prisma.verificationToken.findUnique({
            where: {email}
        })

        if (existingUser) {
            return NextResponse.json({
                message: "Email sudah diberi kode OTP"
            }, {status: 201})
        }

        const otp = Math.floor(100000 + Math.random() * 900000).toString();

        const expiresAt = new Date(Date.now() + 5 * 60 * 1000);

        await prisma.verificationToken.create({
            data: {
                email,
                token: otp,
                expiresAt
            }
        })

        const transporter = nodemailer.createTransport({
            service: 'gmail',
            auth: {
                user: process.env.EMAIL_USER,
                pass: process.env.EMAIL_PASS,
            },
            tls: {
                rejectUnauthorized: false // Membantu menghindari error sertifikat di lokal
            }
        })

        await transporter.sendMail({
            from: `"Chat A[pp" <${process.env.EMAIL_USER}>`,
            to: email,
            subject: `Kode Verifikasi: ${otp}`,
            html: `
                <div style="font-family: sans-serif; padding: 20px; border: 1px solid #eee; border-radius: 10px;">
                <h2 style="color: #000; letter-spacing: -1px;">KONFIRMASI IDENTITAS</h2>
                <p>Halo <strong>${email}</strong>,</p>
                <p>Gunakan kode keamanan di bawah ini untuk memverifikasi pendaftaran Anda:</p>
                <div style="background: #000; color: #fff; padding: 15px; text-align: center; font-size: 24px; font-weight: bold; letter-spacing: 10px; border-radius: 5px;">
                    ${otp}
                </div>
                <p style="font-size: 12px; color: #666; margin-top: 20px;">
                    Kode ini hanya berlaku selama 5 menit. Jika Anda tidak merasa melakukan permintaan ini, abaikan email ini.
                </p>
                </div>
            `,
        })

        return NextResponse.json({
            message: "OTP Terkirim ke Email Anda!",
        }, { status: 201 })
    } catch (error: any) {
        console.error("DETAIL ERROR API:", error); // Munculkan di terminal VS Code
        return NextResponse.json({ message: error.message || "Terjadi Error" }, { status: 500 });    
    }
}