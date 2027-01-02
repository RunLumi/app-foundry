import { createReviewRequest } from '@foundry/review-request';

/** One completion is one saved discard. The request waits for the Today screen to be idle. */
export const review = createReviewRequest('binweigh');
