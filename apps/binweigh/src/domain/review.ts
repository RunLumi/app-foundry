/**
 * The review rule of DESIGN.md (third saved discard, three local days, once per version and per
 * 120 days) is the shared Foundry policy. The app-side wiring in `services/review.ts` adds the
 * "idle, sheet closed, never on launch" part through `@foundry/review-request`.
 */
export {
  EMPTY_REVIEW_STATE,
  recordCompletion as recordSaved,
  reviewDue as askForReview,
  type ReviewState,
} from '../../../../packages/review-request/src/core.ts';
