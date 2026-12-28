import NextAuth from "next-auth";
import { authOptions } from "@/lib/auth";

// NEXTAUTH_URL normalization lives once in @/lib/auth (exact legacy hostnames only).
const handler = NextAuth(authOptions);

export { handler as GET, handler as POST };
