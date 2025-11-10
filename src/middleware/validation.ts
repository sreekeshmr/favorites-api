import { Request, Response, NextFunction } from "express";
import { z } from "zod";

export const mediaSchema = z.object({
  title: z.string().min(1, "Title is required").max(255),
  type: z.enum(["Movie", "TV Show"]),
  director: z.string().min(1, "Director is required").max(255),
  budget: z.number().min(0, "Budget must be non-negative"),
  location: z.string().min(1, "Location is required").max(255),
  duration: z.number().int().min(1, "Duration must be at least 1 minute"),
  yearTime: z.number().int().min(1900).max(new Date().getFullYear() + 5),
});

export const validateMedia = (req: Request, res: Response, next: NextFunction) => {
  try {
    mediaSchema.parse(req.body);
    next();
  } catch (error) {
    if (error instanceof z.ZodError) {
      return res.status(400).json({
        error: "Validation failed",
        details: error.errors.map(err => ({
          field: err.path.join('.'),
          message: err.message
        }))
      });
    }
    next(error);
  }
};

// Option 1: Keep numbers as strings in query (Recommended)
export const paginationSchema = z.object({
  page: z.string().regex(/^\d+$/).transform(Number).pipe(z.number().int().min(1)).default("1"),
  limit: z.string().regex(/^\d+$/).transform(Number).pipe(z.number().int().min(1).max(100)).default("10")
});

export const validatePagination = (req: Request, res: Response, next: NextFunction) => {
  try {
    const validated = paginationSchema.parse(req.query);
    // Store validated numbers in res.locals instead of modifying req.query
    res.locals.pagination = {
      page: validated.page,
      limit: validated.limit
    };
    next();
  } catch (error) {
    if (error instanceof z.ZodError) {
      return res.status(400).json({
        error: "Invalid pagination parameters",
        details: error.errors.map(err => ({
          field: err.path.join('.'),
          message: err.message
        }))
      });
    }
    next(error);
  }
};

// Option 2: Alternative approach with custom interface
interface PaginatedRequest extends Request {
  pagination?: {
    page: number;
    limit: number;
  };
}

export const validatePaginationAlt = (req: PaginatedRequest, res: Response, next: NextFunction) => {
  try {
    const validated = paginationSchema.parse(req.query);
    req.pagination = {
      page: validated.page,
      limit: validated.limit
    };
    next();
  } catch (error) {
    if (error instanceof z.ZodError) {
      return res.status(400).json({
        error: "Invalid pagination parameters",
        details: error.errors.map(err => ({
          field: err.path.join('.'),
          message: err.message
        }))
      });
    }
    next(error);
  }
};