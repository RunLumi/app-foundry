import { createReviewRequest } from '@foundry/review-request';

/**
 * The system review prompt. A completion is a natural pause after play: leaving History, or saving a roll. It is asked
 * only on the tray as it comes back to rest, never while the sheet or history is open. See DESIGN.md "Review request".
 */
export const review = createReviewRequest('rollstone');
