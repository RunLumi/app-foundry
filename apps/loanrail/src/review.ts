import { createReviewRequest } from '@foundry/review-request';

/**
 * The system review prompt. A completion is a natural pause: saving a loan, or leaving the schedule or a comparison.
 * It is asked only on the calculator as it comes back to rest, never while a sheet is open. See DESIGN.md.
 */
export const review = createReviewRequest('loanrail');
