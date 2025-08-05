import NextAuth from "next-auth";
import CredentialsProvider from "next-auth/providers/credentials";
import { user as dummyUsers } from "../../../utils/user.js";

export default NextAuth({
  secret: process.env.NEXTAUTH_SECRET,
  providers: [
    CredentialsProvider({
      name: "Credentials",
      credentials: {
        email: { label: "Email", type: "text" },
        password: { label: "Password", type: "password" }
      },
      async authorize(credentials) {
        const foundUser = dummyUsers.find(
          (u) => u.email === credentials.email && u.password === credentials.password
        );

        if (foundUser) {
          return { email: foundUser.email }; 
        }

        return null; 
      }
    })
  ],
  pages: {
    signIn: "/login", // 
  },
  callbacks: {
    async session({ session, token }) {
      session.user.email = token.email;
      return session;
    },
    async jwt({ token, user }) {
      if (user) token.email = user.email;
      return token;
    }
  }
});
