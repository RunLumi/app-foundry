import { createReviewRequest } from '@foundry/review-request';

/** The system review prompt: armed by a saved reset, asked only on the Counters screen, never while counting. */
export const review = createReviewRequest('clicktick');
