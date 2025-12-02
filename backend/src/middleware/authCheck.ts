import jwt from 'jsonwebtoken';
import type { Request, Response, NextFunction } from 'express';

export const authCheck=(req:Request,res:Response,next:NextFunction)=>{
    try{
        const token=req.headers.authorization?.split(" ")[1];
        if(!token){
            return res.status(401).json({message:"Unauthorized access token is missing"});
        }
        const decoded=jwt.verify(token,'your_jwt_secret_key');
        // console.log(decoded);
        (req as any).user=decoded;
        next();     
    }
    catch(err){
        return res.status(401).json({message:"Unauthorized access"});
    }

}
