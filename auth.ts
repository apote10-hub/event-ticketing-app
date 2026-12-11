import NextAuth from "next-auth";
import Credentials from "next-auth/providers/credentials";
import { PrismaAdapter } from "@auth/prisma-adapter";
import bcrypt from "bcryptjs";
import { UserRole } from "@/generated/prisma/enums";
import { loginSchema } from "@/lib/auth/validation";
import { prisma } from "@/lib/prisma";
import {
  clearLoginFailure,
  isLoginRateLimited,
  recordLoginFailure,
} from "@/lib/auth/rate-limit";

const dummyPasswordHash =
  "$2b$12$ASsSYA7hHOuJQcN7OtV77u/oFsGAVEttdvCJhbmngVWJ3cF7aq66G";

export const { handlers, auth, signIn, signOut } = NextAuth({
  adapter: PrismaAdapter(prisma),
  session: { strategy: "jwt" },
  pages: {
    signIn: "/login",
  },
  providers: [
    Credentials({
      credentials: {
        email: { label: "Email", type: "email" },
        password: { label: "Password", type: "password" },
      },
      async authorize(credentials) {
        const parsed = loginSchema.safeParse(credentials);
        if (!parsed.success) return null;

        const { email, password } = parsed.data;
        if (await isLoginRateLimited(email)) return null;

        const user = await prisma.user.findUnique({
          where: { email },
          select: {
            id: true,
            name: true,
            email: true,
            passwordHash: true,
            role: true,
            suspendedAt: true,
          },
        });
        const passwordMatches = await bcrypt.compare(
          password,
          user?.passwordHash ?? dummyPasswordHash,
        );

        if (
          !user ||
          !user.passwordHash ||
          !passwordMatches ||
          user.suspendedAt
        ) {
          await recordLoginFailure(email);
          return null;
        }

        await clearLoginFailure(email);
        return {
          id: user.id,
          name: user.name,
          email: user.email,
          role: user.role ?? UserRole.ATTENDEE,
        };
      },
    }),
  ],
  callbacks: {
    jwt({ token, user }) {
      if (user) {
        token.sub = user.id;
        token.role = user.role;
      }
      return token;
    },
    session({ session, token }) {
      if (session.user && token.sub) {
        session.user.id = token.sub;
        session.user.role = token.role
          ? (token.role as UserRole)
          : UserRole.ATTENDEE;
      }
      return session;
    },
  },
});
