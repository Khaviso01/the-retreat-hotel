import {
  Router,
  type Response,
  type NextFunction
} from 'express';

import { z, ZodError } from 'zod';
import { Prisma } from '@prisma/client';
import { completedStay } from '../services/reviewEligibility.js';
import { prisma } from '../services/prisma.js';
import {
  requireAuth,
  type AuthRequest
} from '../middleware/auth.js';

// Initialize the Express router for hotel reviews.
const router = Router();

// Define validation rules for submitting reviews.
const reviewSchema = z.object({
  bookingId: z.string().trim().min(1),
  rating: z.number().int().min(1).max(5),
  text: z.string().trim().min(5).max(2000)
});

// Handle asynchronous routes safely.
function asyncRoute(
  handler: (req: AuthRequest, res: Response) => Promise<void>
) {
  return (
    req: AuthRequest,
    res: Response,
    next: NextFunction
  ) => {
    Promise.resolve(handler(req, res)).catch(next);
  };
}

// Convert Prisma records to the existing API response format.

function formatReview(review: {
  id: string;
  userId: string;
  bookingId?: string | null;
  branchId: string;
  rating: number;
  text: string;
  createdAt: Date;
  user?: {
    name: string;
  };
  branch?: {
    name: string;
  };
}) {
  return {
    id: review.id,
    userId: review.userId,
    verifiedStay: Boolean(review.bookingId),
    branchId: review.branchId,
    rating: review.rating,
    text: review.text,
    createdAt: review.createdAt.toISOString(),
    user: review.user,
    branch: review.branch
  };
}


// GET /api/reviews
// Retrieve all hotel reviews from PostgreSQL.

router.get(
  '/',
  asyncRoute(async (_req, res) => {
    const reviews = await prisma.review.findMany({
      include: {
        user: {
          select: {
            name: true
          }
        },
        branch: {
          select: {
            name: true
          }
        }
      },
      orderBy: {
        createdAt: 'desc'
      }
    });

    res.json(reviews.map(formatReview));
  })
);


// POST /api/reviews
// Allow authenticated users to submit hotel reviews.
router.post(
  '/',
  requireAuth,
  asyncRoute(async (req, res) => {
    // Validate the review submitted by the user.
    const values = reviewSchema.parse(req.body);

    // Derive the hotel from an owned, completed reservation rather than trusting a client-supplied branch.
    const booking = await prisma.booking.findFirst({
      where: { id: values.bookingId, userId: req.auth!.sub },
      include: { room: true, review: true }
    });
    if (!booking || !completedStay(booking)) {
      res.status(403).json({ error: 'Only completed, paid and confirmed stays can be reviewed.' });
      return;
    }
    if (booking.review) {
      res.status(409).json({ error: 'You have already reviewed this stay.' });
      return;
    }
    // The unique booking relation also prevents duplicate submissions from concurrent requests.
    const review = await prisma.review.create({
      data: {
        bookingId: booking.id,
        userId: req.auth!.sub,
        branchId: booking.room.branchId,
        rating: values.rating,
        text: values.text
      }
    });

    res.status(201).json(formatReview(review));
  })
);

// Handle validation and database errors.
router.use(
  (
    error: unknown,
    _req: AuthRequest,
    res: Response,
    _next: NextFunction
  ) => {
    if (error instanceof ZodError) {
      res.status(400).json({
        error: 'Invalid review information.',
        details: error.flatten()
      });
      return;
    }

    if (error instanceof Prisma.PrismaClientKnownRequestError && error.code === 'P2002') {
      res.status(409).json({ error: 'You have already reviewed this stay.' });
      return;
    }
    console.error('Reviews API error:', error);

    res.status(500).json({
      error: 'Failed to process review request.'
    });
  }
);

// Export the reviews router.
export default router;
