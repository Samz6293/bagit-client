import { betterAuth } from "better-auth";
import { APIError, createAuthMiddleware } from "better-auth/api";
import { mongodbAdapter } from "@better-auth/mongo-adapter";
import { MongoClient } from "mongodb";

if (!process.env.MONGODB_URI) throw new Error("MONGODB_URI is missing from .env.local");

const mongoClient = new MongoClient(process.env.MONGODB_URI);
const db = mongoClient.db("bagit");

export const auth = betterAuth({
    database: mongodbAdapter(db, { client: mongoClient }),

    emailAndPassword: {
        enabled: true,
        minPasswordLength: 8,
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

            const name = String(ctx.body?.name ?? "").trim();
            if (!name) throw new APIError("BAD_REQUEST", { message: "Please enter your full name." });

            // count only the digits, so "+880 1712-345678" is fine
            const digits = String(ctx.body?.phone ?? "").replace(/\D/g, "");
            if (digits.length < 7) throw new APIError("BAD_REQUEST", { message: "This phone number is too short." });
        }),
    },
});
