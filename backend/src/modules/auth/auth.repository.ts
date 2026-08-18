import { prisma } from "../../config/prisma";


export function  findUserByEmail(email: string) {
    return prisma.user.findUnique({
      where: { email },
    });
  }

  

export function  createUser(email: string, password: string) {
    return prisma.user.create({
      data: {
        email,
        password,
      },
    });
  }

export function saveRefreshToken(data: {
   userId: string;
  tokenId: string;
  tokenHash: string;
  userAgent?: string;
  ipAddress?: string;
  expiresAt: Date;
}) {
  return prisma.refreshToken.create({
    data,
  });
}

export function findRefreshTokenById(tokenId: string) {
  return prisma.refreshToken.findUnique({
    where: { tokenId },
  });
}