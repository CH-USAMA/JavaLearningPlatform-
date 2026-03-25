import { Request, Response, NextFunction } from 'express';
import { verifyToken } from '../utils/auth';
import prisma from '../utils/prisma';

export interface AuthRequest extends Request {
  user?: any;
}

export const protect = async (req: AuthRequest, res: Response, next: NextFunction): Promise<void> => {
  let token;
  if (req.headers.authorization && req.headers.authorization.startsWith('Bearer')) {
    try {
      token = req.headers.authorization.split(' ')[1];
      const decoded: any = verifyToken(token);
      req.user = await prisma.user.findUnique({ where: { id: decoded.id }, select: { id: true, email: true, name: true } });
      next();
    } catch (error) {
       res.status(401).json({ message: 'Not authorized, token failed' });
    }
  } else {
     res.status(401).json({ message: 'Not authorized, no token' });
  }
};
