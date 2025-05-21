import { DefaultSession } from "next-auth";
// import { JWT } from "next-auth/jwt"; // Removed unused import

declare module "next-auth" {
  interface Session {
    user: {
      role?: string;
      agency?: {
        id: string;
        name: string;
        hubId: string;
      };
    } & DefaultSession["user"];
  }

  interface User {
    role?: string;
    agency?: {
      id: string;
      name: string;
      hubId: string;
    };
  }
}

declare module "next-auth/jwt" {
  interface JWT {
    role?: string;
    agency?: {
      id: string;
      name: string;
      hubId: string;
    };
  }
} 