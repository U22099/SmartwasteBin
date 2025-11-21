// In-memory store for the bin status
type BinStatus = 'Filled' | 'Empty';

let status: BinStatus = 'Empty';

export const getBinStatus = (): BinStatus => status;

export const setBinStatus = (newStatus: BinStatus): BinStatus => {
  if (newStatus === 'Filled' || newStatus === 'Empty') {
    status = newStatus;
  }
  return status;
};
