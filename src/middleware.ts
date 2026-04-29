import { NextResponse } from "next/server";
import type { NextRequest } from "next/server";

export function middleware(req: NextRequest) {
    const token = req.cookies.get('auth_token')

    const { pathname } = req.nextUrl

    if (!token && pathname.startsWith('/user')) {
        return NextResponse.redirect(new URL('/signin', req.url))
    }

    return NextResponse.next()
}

export const config = {
    matcher: ['/user/:path*'],
};