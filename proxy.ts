import { NextRequest, NextResponse } from "next/server";
import { auth } from "@/lib/auth";
import { areaPaths, getPathAfterLogin } from "@/lib/roles";

// runs before the pages in matcher open, and sends people to the right place
// it isn't the security: our Express server checks every private request itself
export async function proxy(request: NextRequest) {
    const { pathname, search } = request.nextUrl;
    const redirectTo = (path: string) => NextResponse.redirect(new URL(path, request.url));

    // disableRefresh: only look. Making a login last longer needs a new cookie, which the proxy wouldn't pass on
    const session = await auth.api.getSession({ headers: request.headers, query: { disableRefresh: true } });
    const role = session?.user.role ?? "customer";

    // Login and Register: only for logged-out people
    if (pathname === "/login" || pathname === "/register") {
        return session ? redirectTo(getPathAfterLogin(role, search)) : NextResponse.next();
    }

    // private pages: logged out goes to Login, which brings them back here afterwards
    if (!session) return redirectTo(`/login?next=${encodeURIComponent(pathname + search)}`);
    if (!pathname.startsWith(areaPaths[role])) return redirectTo("/access-denied");

    return NextResponse.next();
}

export const config = {
    // :path* means the page itself and everything under it
    matcher: ["/dashboard/:path*", "/operator/:path*", "/admin/:path*", "/login", "/register"],
};
