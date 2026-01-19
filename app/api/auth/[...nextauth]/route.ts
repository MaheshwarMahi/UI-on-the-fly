import NextAuth from "next-auth"
import GoogleProvider from "next-auth/providers/google"
import GithubProvider from "next-auth/providers/github"
import CredentialsProvider from "next-auth/providers/credentials"
import { db } from "@/lib/db"
import bcrypt from "bcryptjs"

if (!process.env.GOOGLE_CLIENT_ID || !process.env.GOOGLE_CLIENT_SECRET) {
    console.warn("⚠️  WARNING: Google Login will fail. Missing GOOGLE_CLIENT_ID or GOOGLE_CLIENT_SECRET in .env.local");
}
if (!process.env.GITHUB_ID || !process.env.GITHUB_SECRET) {
    console.warn("⚠️  WARNING: GitHub Login will fail. Missing GITHUB_ID or GITHUB_SECRET in .env.local");
}

const handler = NextAuth({
    providers: [
        GoogleProvider({
            clientId: process.env.GOOGLE_CLIENT_ID || "",
            clientSecret: process.env.GOOGLE_CLIENT_SECRET || "",
        }),
        GithubProvider({
            clientId: process.env.GITHUB_ID || "",
            clientSecret: process.env.GITHUB_SECRET || "",
        }),
        CredentialsProvider({
            name: "Credentials",
            credentials: {
                email: { label: "Email", type: "email" },
                password: { label: "Password", type: "password" }
            },
            async authorize(credentials) {
                if (!credentials?.email || !credentials?.password) return null;

                const user = db.findUserByEmail(credentials.email as string);
                if (!user || user.provider !== 'email') return null;

                const isValid = await bcrypt.compare(credentials.password as string, user.password || "");
                if (!isValid) return null;

                return { id: user.id, name: user.name, email: user.email };
            }
        })
    ],
    pages: {
        signIn: '/login',
        error: '/login', // Error code passed in query string as ?error=
    },
    session: {
        strategy: "jwt",
    },
    callbacks: {
        async session({ session, token }) {
            if (token && session.user) {
                session.user.name = token.name;
                session.user.email = token.email;
            }
            return session;
        }
    },
    secret: process.env.NEXTAUTH_SECRET || "fallback_secret_for_dev_only",
})

export { handler as GET, handler as POST }
