import { betterAuth } from "better-auth";
import { APIError, createAuthMiddleware, getSessionFromCtx } from "better-auth/api";
import { jwt } from "better-auth/plugins";
import { mongodbAdapter } from "@better-auth/mongo-adapter";
import { MongoClient } from "mongodb";
import { minPasswordLength, nameError, optionalPhoneError, phoneError } from "@/lib/validate";

if (!process.env.MONGODB_URI) throw new Error("MONGODB_URI is missing from .env.local");

// where imgbb keeps uploaded photos: "https://i.ibb.co/abc123/sara.jpg"
const imgbbAddress = "https://i.ibb.co/";

const mongoClient = new MongoClient(process.env.MONGODB_URI);
// exported for app/api/operators, which sets the role Better Auth won't take from a form
export const db = mongoClient.db("bagit");

export const auth = betterAuth({
    database: mongodbAdapter(db, { client: mongoClient }),

    emailAndPassword: {
        enabled: true,
        minPasswordLength,
    },

    socialProviders: {
        google: {
            clientId: process.env.GOOGLE_CLIENT_ID as string, 
            clientSecret: process.env.GOOGLE_CLIENT_SECRET as string, 
        },
    },

    user: {
        additionalFields: {
            // input: false means nobody can send their own role, so every new account is a customer
            role: {
                type: ["customer", "operator", "admin"],
                required: false,
                defaultValue: "customer",
                input: false,
            },
            // optional here because Google doesn't send a phone number; the register form's is checked below
            phone: {
                type: "string",
                required: false,
            },
            // only the customer's profile asks for it; empty until they add it
            address: {
                type: "string",
                required: false,
            },
        },
    },

    hooks: {
        // runs before every auth request, auth.api.getSession included; the form checks are only for Register and the profile's Save Changes
        before: createAuthMiddleware(async (ctx) => {
            // if the first connection failed, the driver keeps the closed one forever; this makes a new one (does nothing when connected)
            await mongoClient.connect();

            // the same checks the register form does, because the form can be skipped
            if (ctx.path === "/sign-up/email") {
                const message = nameError(String(ctx.body?.name ?? "")) || phoneError(String(ctx.body?.phone ?? ""));
                if (message) throw new APIError("BAD_REQUEST", { message });
            }

            // an operator the Admin turned off can't login; the Express server already deleted their sessions
            if (ctx.path === "/sign-in/email") {
                const email = String(ctx.body?.email ?? "").trim().toLowerCase();
                const user = await db.collection("user").findOne({ email });
                if (user?.isActive === false) {
                    throw new APIError("FORBIDDEN", { message: "Your account is turned off. Ask the Admin to turn it on." });
                }
            }

            // the profile form's checks; an operator must keep a phone number, because customers call them
            if (ctx.path === "/update-user") {
                const session = await getSessionFromCtx(ctx);
                const checkPhone = session?.user.role === "operator" ? phoneError : optionalPhoneError;

                const name = ctx.body?.name;
                const phone = ctx.body?.phone;
                const message = (name !== undefined ? nameError(String(name)) : "") || (phone !== undefined ? checkPhone(String(phone)) : "");
                if (message) throw new APIError("BAD_REQUEST", { message });

                // a photo must come from our upload, which puts it on imgbb; next.config.ts only allows images from there
                const image = ctx.body?.image;
                if (image !== undefined && !String(image).startsWith(imgbbAddress)) {
                    throw new APIError("BAD_REQUEST", { message: "Upload your photo with Change Photo." });
                }
            }
        }),
    },

    plugins: [
        // signs the token our Express server checks; it lasts 15 minutes
        jwt({
            jwt: {
                // what goes inside, besides the user's id, which is always there as "sub"
                definePayload: ({ user }) => ({ role: user.role }),
            },
        }),
    ],
});
