/**
 * Several cores on one parts receipt. After a tag is saved with "Add next", the form keeps what the receipt shares
 * (supplier, day, return window, receipt number, where the old part is) and empties what belongs to one part.
 */
export type ReceiptFields = {
  readonly supplierId: string | undefined;
  readonly name: string;
  readonly windowDays: number | null;
  readonly part: string;
  readonly charge: string;
  readonly job: string;
};

/**
 * The form for the next core on the same receipt. A supplier that was new is now saved under `savedSupplierId`, so the
 * next tag picks it instead of creating it a second time.
 */
export function nextOnReceipt<F extends ReceiptFields>(
  saved: F,
  savedSupplierId: string | undefined,
): F {
  return {
    ...saved,
    supplierId: savedSupplierId ?? saved.supplierId,
    name: '',
    windowDays: null,
    part: '',
    charge: '',
    job: '',
  };
}
