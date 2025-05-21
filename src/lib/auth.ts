import { hash, compare } from 'bcryptjs';
import { PrismaClient, Prisma } from '@prisma/client';

const prisma = new PrismaClient();

type UserWithAgency = Prisma.UserGetPayload<{
  include: { agency: true }
}>;

export async function hashPassword(password: string): Promise<string> {
  return hash(password, 12);
}

export async function verifyPassword(
  password: string,
  hashedPassword: string
): Promise<boolean> {
  return compare(password, hashedPassword);
}

export async function createUser({
  email,
  password,
  name,
  role,
  agencyId,
}: {
  email: string;
  password: string;
  name: string;
  role: 'admin' | 'agency_user';
  agencyId: string;
}): Promise<UserWithAgency> {
  const hashedPassword = await hashPassword(password);
  
  return prisma.user.create({
    data: {
      email,
      password: hashedPassword,
      name,
      role,
      agencyId,
    },
    include: {
      agency: true,
    },
  });
}

export async function findUserByEmail(email: string): Promise<UserWithAgency | null> {
  return prisma.user.findUnique({
    where: { email },
    include: {
      agency: true,
    },
  });
}

export async function validateUser(
  email: string,
  password: string
): Promise<Omit<UserWithAgency, 'password'> | null> {
  const user = await findUserByEmail(email);
  
  if (!user) {
    return null;
  }

  const isValid = await verifyPassword(password, user.password);
  
  if (!isValid) {
    return null;
  }

  // Don't return the password
  // eslint-disable-next-line @typescript-eslint/no-unused-vars
  const { password: _, ...userWithoutPassword } = user;
  return userWithoutPassword;
} 