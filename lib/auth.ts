import { betterAuth } from "better-auth";
import { APIError, createAuthMiddleware } from "better-auth/api";
import { jwt } from "better-auth/plugins";
import { mongodbAdapter } from "@better-auth/mongo-adapter";
import { MongoClient } from "mongodb";
import { minPasswordLength, nameError, phoneError } from "@/lib/validate";

if (!process.env.MONGODB_URI) throw new Error("MONGODB_URI is missing from .env.local");

const mongoClient = new MongoClient(process.env.MONGODB_URI);
const db = mongoClient.db("bagit");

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
        },
    },

    hooks: {
        // runs before every auth request; only the register form needs these checks
        before: createAuthMiddleware(async (ctx) => {
            if (ctx.path !== "/sign-up/email") return;

            // the same checks the register form does, because the form can be skipped
            const message = nameError(String(ctx.body?.name ?? "")) || phoneError(String(ctx.body?.phone ?? ""));
            if (message) throw new APIError("BAD_REQUEST", { message });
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
