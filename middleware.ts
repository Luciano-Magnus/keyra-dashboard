import { NextResponse } from "next/server"
import type { NextRequest } from "next/server"

export function middleware(request: NextRequest) {
    // Check if user is accessing protected routes
    if (request.nextUrl.pathname.startsWith("/dashboard") || request.nextUrl.pathname.startsWith("/products")) {
        const token = request.cookies.get("keyra_token")?.value

        if (!token || token.trim() === "") {
            return NextResponse.redirect(new URL("/", request.url))
        }

        if (token.length < 10) {
            return NextResponse.redirect(new URL("/", request.url))
        }
    }

    return NextResponse.next()
}

export const config = {
    matcher: ["/dashboard/:path*", "/products/:path*"],
}
