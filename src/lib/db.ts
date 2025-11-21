// In-memory store for the bin status
type BinStatus = 'Filled' | 'Not Filled';

let status: BinStatus = 'Not Filled';

export const getBinStatus = (): BinStatus => status;

export const setBinStatus = (newStatus: BinStatus): BinStatus => {
  if (newStatus === 'Filled' || newStatus === 'Not Filled') {
    status = newStatus;
  }
  return status;
};
