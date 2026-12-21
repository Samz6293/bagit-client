import { headers } from "next/headers";
import { auth } from "@/lib/auth";
import { photoError } from "@/lib/validate";

// POST /api/upload: takes one photo, puts it on imgbb, and answers with its link
// it runs on our Next.js server, so the imgbb key never reaches the browser
export async function POST(request: Request) {
    // only logged-in people can upload, or anyone could fill our imgbb account
    const session = await auth.api.getSession({ headers: await headers() });
    if (!session) return Response.json({ message: "Login again to change your photo." }, { status: 401 });

    // the same check the form does, because the form can be skipped
    const photo = (await request.formData()).get("photo");
    if (!(photo instanceof File)) return Response.json({ message: "Choose a photo first." }, { status: 400 });
    const message = photoError(photo);
    if (message) return Response.json({ message }, { status: 400 });

    // imgbb takes the file as "image" and the key in the link
    const imgbbData = new FormData();
    imgbbData.append("image", photo);
    const res = await fetch(`https://api.imgbb.com/1/upload?key=${process.env.IMGBB_API_KEY}`, { method: "POST", body: imgbbData });
    if (!res.ok) return Response.json({ message: "The photo didn’t upload. Please try again." }, { status: 502 });

    const result = await res.json();
    return Response.json({ url: result.data.url });
}
