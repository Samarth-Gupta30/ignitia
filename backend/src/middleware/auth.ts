
import { Request, Response, NextFunction } from 'express';
import jwt from 'jsonwebtoken';

export interface AuthRequest extends Request {
  userId?: string;
}

interface JwtPayload {
  userId?: string;
  id?: string;
}

export const authenticateToken = (
  req: Request,
  res: Response,
  next: NextFunction
): void => {
  const authRequest = req as AuthRequest;
  const authHeader = req.headers.authorization;

  if (!authHeader || !authHeader.startsWith('Bearer ')) {
    res.status(401).json({
      message: 'Access denied. Authentication token required.'
    });
    return;
  }

  const token = authHeader.split(' ')[1];
  const secret = process.env.JWT_SECRET;

  if (!secret) {
    res.status(500).json({
      message: 'Server authentication configuration error.'
    });
    return;
  }

  try {
    const decoded = jwt.verify(token, secret) as JwtPayload;

    const userId = decoded.userId || decoded.id;

    if (!userId) {
      res.status(401).json({
        message: 'Invalid authentication token.'
      });
      return;
    }

    authRequest.userId = userId;
    next();
  } catch {
    res.status(403).json({
      message: 'Invalid or expired authentication token.'
    });
  }
};
