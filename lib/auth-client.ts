import { createAuthClient } from "better-auth/react";
import { inferAdditionalFields, jwtClient } from "better-auth/client/plugins";
import type { auth } from "@/lib/auth";

// inferAdditionalFields tells TypeScript that a user also has a role and a phone
export const authClient = createAuthClient({
    plugins: [inferAdditionalFields<typeof auth>(), jwtClient()],
});
