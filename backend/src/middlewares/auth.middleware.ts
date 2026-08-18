
import { AppError } from "../shared/errors/errors";
import jwt from "jsonwebtoken";
export async function authenticate(
 req : any,
 res : any,
 next : any
){
 try{

  const token =
   req.headers.authorization
    ?.replace("Bearer ","");

  if(!token){
    throw new AppError(
      "Unauthorized",
      401
    );
  }

  const payload =
   jwt.verify(
      token,
      process.env.JWT_ACCESS_SECRET!
   );

  req.user = payload;

  next();

 }catch{
   next(
    new AppError(
      "Unauthorized",
      401
    )
   );
 }
}