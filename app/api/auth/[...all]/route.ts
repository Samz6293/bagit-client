import { auth } from "@/lib/auth";
import { toNextJsHandler } from "better-auth/next-js";

// Better Auth answers every request under /api/auth: register, login, logout, Google...
export const { GET, POST } = toNextJsHandler(auth);
