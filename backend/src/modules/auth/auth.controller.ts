import { NextFunction, Request, Response } from "express";
import { loginSchema, registerSchema } from "./auth.schema";
import { login, register } from "./auth.service";

export async function registerController (req : Request, res : Response, next : NextFunction) {
    try {
      const data = registerSchema.parse(req.body);
 
      const result = await register(
        data.email,
        data.password
      );
 
      return res.status(201).json(result);
    } catch (error) {
      next(error);
    }
  };
 

export async function  loginController(req : Request, res : Response, next : NextFunction) {
    try {
      const data = loginSchema.parse(req.body);

      const userAgent = req.headers['user-agent'] || "Unknown";
      const ipAddress = req.ip || req.socket.remoteAddress || "Unknown";
 
      const result = await login(
        data.email,
        data.password,
        userAgent,
        ipAddress
      );
 
      return res.status(200).json(result);
    } catch (error) {
      next(error);
    }
  };


export async function refreshTokenController(req : Request, res : Response, next : NextFunction) {

}

