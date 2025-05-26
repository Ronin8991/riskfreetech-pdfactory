import NextAuth from "next-auth";
import CredentialsProvider from "next-auth/providers/credentials";
import { compare } from "bcryptjs";
// import usersFromFile from "@/data/users.json"; // We will no longer use this
import { DynamoDBClient } from "@aws-sdk/client-dynamodb";
import { DynamoDBDocumentClient, GetCommand } from "@aws-sdk/lib-dynamodb";

// Configure AWS DynamoDB Client
const region = process.env.AWS_REGION || "your-default-region"; // Replace with your default region or ensure AWS_REGION is set
const client = new DynamoDBClient({ region });
const docClient = DynamoDBDocumentClient.from(client);
const tableName = process.env.DYNAMODB_TABLE_NAME; // Ensure this is set in your environment variables

if (!tableName) {
  throw new Error("DYNAMODB_TABLE_NAME environment variable is not set.");
}

const handler = NextAuth({
  providers: [
    CredentialsProvider({
      name: "Credentials",
      credentials: {
        email: { label: "Email", type: "email" },
        password: { label: "Password", type: "password" }
      },
      async authorize(credentials) {
        if (!credentials?.email || !credentials?.password) {
          throw new Error('Please enter both email and password');
        }

        try {
          const getParams = {
            TableName: tableName,
            Key: {
              email: credentials.email, // Assuming 'email' is your Partition Key
            },
          };

          const { Item: user } = await docClient.send(new GetCommand(getParams));

          if (!user) {
            console.log("No user found with email:", credentials.email);
            throw new Error('No user found with this email');
          }

          // Ensure the password from DB is user.passwordHash (or whatever you named it)
          // and credentials.password is the plaintext password from the form
          const isPasswordValid = await compare(credentials.password, user.passwordHash);

          if (!isPasswordValid) {
            console.log("Invalid password for user:", credentials.email);
            throw new Error('Invalid password');
          }
          
          // Reconstruct the agency object if stored as separate fields
          const agencyData = user.agencyId && user.agencyName && user.agencyHubId ? {
            id: user.agencyId,
            name: user.agencyName,
            hubId: user.agencyHubId,
          } : user.agency; // Fallback to user.agency if it exists directly (for compatibility or different structures)


          console.log("User authenticated:", user.email);
          return {
            id: user.userId, // Make sure your DynamoDB item has 'userId'
            email: user.email,
            name: user.name,
            role: user.role,
            agency: agencyData,
            // Include any other fields you need in the session from the user object
            // For example:
            // emailVerified: user.emailVerified,
            // forcePasswordReset: user.forcePasswordReset,
          };
        } catch (error) {
          console.error("Error during authorization:", error);
          // It's good practice to not reveal specific error details to the client
          // For instance, whether the user was not found or password was incorrect can be a security risk
          // A generic message is often better.
          throw new Error('Authentication failed. Please check your credentials.');
        }
      }
    })
  ],
  callbacks: {
    async jwt({ token, user, account }) {
      if (account && user) {
        return {
          ...token,
          role: user.role,
          agency: user.agency,
        };
      }
      return token;
    },
    async session({ session, token }) {
      return {
        ...session,
        user: {
          ...session.user,
          role: token.role,
          agency: token.agency,
        },
      };
    },
    async redirect({ url, baseUrl }) {
      // If the URL is relative, prepend the base URL
      if (url.startsWith("/")) {
        return `${baseUrl}${url}`;
      }
      // If the URL is on the same origin, allow it
      else if (new URL(url).origin === baseUrl) {
        return url;
      }
      // Default to the base URL
      return baseUrl;
    }
  },
  pages: {
    signIn: '/login',
    error: '/login',
  },
  session: {
    strategy: "jwt",
    maxAge: 30 * 24 * 60 * 60, // 30 days
    updateAge: 24 * 60 * 60, // Update session every 24 hours
  },
  cookies: {
    sessionToken: {
      name: `next-auth.session-token`,
      options: {
        httpOnly: true,
        sameSite: 'lax',
        path: '/',
        secure: process.env.NODE_ENV === 'production',
        maxAge: 30 * 24 * 60 * 60, // 30 days
      }
    },
    callbackUrl: {
      name: `next-auth.callback-url`,
      options: {
        sameSite: 'lax',
        path: '/',
        secure: process.env.NODE_ENV === 'production',
      }
    },
    csrfToken: {
      name: 'next-auth.csrf-token',
      options: {
        httpOnly: true,
        sameSite: 'lax',
        path: '/',
        secure: process.env.NODE_ENV === 'production',
      }
    }
  },
  secret: process.env.NEXTAUTH_SECRET,
  debug: process.env.NODE_ENV === 'development',
});

export { handler as GET, handler as POST }; 