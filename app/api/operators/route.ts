import { headers } from "next/headers";
import { APIError } from "better-auth/api";
import { ObjectId } from "mongodb";
import { auth, db } from "@/lib/auth";
import { emailError, nameError, passwordError, phoneError } from "@/lib/validate";

// where the photo box puts photos; next.config.ts only allows images from there
const imgbbAddress = "https://i.ibb.co/";

// POST /api/operators: the Admin adds an operator
// it lives here, not on the Express server, because only Better Auth can make a login: it hashes the password
export async function POST(request: Request) {
    // only the Admin; proxy.ts only redirects pages, so this route checks for itself
    const session = await auth.api.getSession({ headers: await headers() });
    if (!session) return Response.json({ message: "Login again to add an operator." }, { status: 401 });
    if (session.user.role !== "admin") return Response.json({ message: "Only the Admin can add operators." }, { status: 403 });

    // the same checks the popup does, because the popup can be skipped
    const body = await request.json();
    const name = String(body.name ?? "").trim();
    const email = String(body.email ?? "").trim();
    const phone = String(body.phone ?? "").trim();
    const password = String(body.password ?? "");
    const image = String(body.image ?? "");

    const message = nameError(name) || emailError(email) || phoneError(phone) || passwordError(password);
    if (message) return Response.json({ message }, { status: 400 });
    if (image && !image.startsWith(imgbbAddress)) return Response.json({ message: "Add the photo with the photo box." }, { status: 400 });

    // auth.api calls Better Auth straight from our server: the same sign-up as the Register page,
    // but without request headers, so no cookie is sent back and the Admin stays logged in as themselves
    let userId: string;
    try {
        const result = await auth.api.signUpEmail({ body: { name, email, password, phone, image: image || undefined } });
        userId = result.user.id;
    }
    catch (error) {
        // APIError is how Better Auth says no; any other error is a real crash, so it goes on to Next.js
        if (!(error instanceof APIError)) throw error;
        // the popup shows this under the Email field
        if (error.body?.code?.startsWith("USER_ALREADY_EXISTS")) {
            return Response.json({ field: "email", message: "Someone already uses this email." }, { status: 409 });
        }
        return Response.json({ message: error.message }, { status: 400 });
    }

    // every sign-up makes a customer (role has input: false), so the role is set here, on the database
    // the sign-up also logged the new operator in on our server; that session is no one's, so it goes
    await db.collection("user").updateOne({ _id: new ObjectId(userId) }, { $set: { role: "operator", isActive: true } });
    await db.collection("session").deleteMany({ userId: new ObjectId(userId) });

    return Response.json({ _id: userId, name }, { status: 201 });
}
