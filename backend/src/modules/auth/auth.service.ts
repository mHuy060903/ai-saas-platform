import   { createUser, findUserByEmail, saveRefreshToken } from "./auth.repository";
import { AppError } from "../../shared/errors/errors";
import { comparePassword, generateAccessToken, generateRefreshToken, hashPassword } from "../../shared/utils/jwt";
 "./auth.repository";



export async function register(email: string, password: string) {

 const existing =
  await findUserByEmail(email);

 if(existing){
   throw new AppError(
      "Email already exists",
      409
   );
 }

 const hashedPassword =
   await hashPassword(password);

 const user =
   await createUser(
      email,
      hashedPassword
   );

 return user;
}


export  async function login(email: string,password:string, userAgent: string, ipAddress: string) {

 const user =
  await findUserByEmail(email);

 if(!user){
   throw new AppError(
      "Invalid credentials",
      401
   );
 }

 const valid =
   await comparePassword(
      password,
      user.password
   );

 if(!valid){
   throw new AppError(
      "Invalid credentials",
      401
   );
 }

 const accessToken =
   generateAccessToken(user.id);

 const {token: refreshToken, tokenId} =
   generateRefreshToken(user.id);

  const tokenHash = await hashPassword(refreshToken);

  await saveRefreshToken({
  userId: user.id,
  tokenId,
  tokenHash,
  userAgent,
  ipAddress,
  expiresAt: new Date(
    Date.now() +
      7 * 24 * 60 * 60 * 1000
  ),
});

 return {
   accessToken,
   refreshToken
 };
}