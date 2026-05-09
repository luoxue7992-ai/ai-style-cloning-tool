import { Request, Response, NextFunction } from 'express'
import logger from '../utils/logger.js'

export class AppError extends Error {
  constructor(
    public statusCode: number,
    public message: string,
    public details?: any
  ) {
    super(message)
    Object.setPrototypeOf(this, AppError.prototype)
  }
}

export const errorHandler = (
  err: Error | AppError,
  req: Request,
  res: Response,
  next: NextFunction
) => {
  if (err instanceof AppError) {
    logger.error({
      status: err.statusCode,
      message: err.message,
      details: err.details,
      path: req.path,
    })
    return res.status(err.statusCode).json({
      error: err.message,
      details: err.details,
    })
  }

  logger.error({
    error: err.message,
    stack: err.stack,
    path: req.path,
  })

  res.status(500).json({
    error: 'Internal Server Error',
    message: process.env.NODE_ENV === 'development' ? err.message : undefined,
  })
}
