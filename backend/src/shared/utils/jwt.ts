import jwt from "jsonwebtoken";
import bcrypt from "bcrypt";
import { v4 as uuidv4 } from "uuid";

export async function hashPassword(password: string): Promise<string> {
       const hashedPassword = await bcrypt.hash(password, 10);
         return hashedPassword;
}

export async function comparePassword(
  password: string,
  hashedPassword: string
): Promise<boolean> {
  return bcrypt.compare(password, hashedPassword);
}


export function generateAccessToken(
  userId: string
) {
  return jwt.sign(
    { userId },
    process.env.JWT_ACCESS_SECRET!,
    {
      expiresIn: "15m",
    }
  );
}
export function generateRefreshToken(
  userId: string
) {
   const tokenId = uuidv4();
  const token = jwt.sign(
    {   sub: userId,
      jti: tokenId, },
    process.env.JWT_REFRESH_SECRET!,
    {
      expiresIn: "7d",
    }
  );

  return { token, tokenId };
}