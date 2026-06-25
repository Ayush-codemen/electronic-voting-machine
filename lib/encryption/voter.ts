import crypto from 'crypto';

const HASH_ALGORITHM = 'sha256';

export function generateVoterIdHash(voterId: string, secret?: string): string {
  const hashSecret = secret || process.env.VOTER_HASH_SECRET || 'voter-anonymity-secret';
  return crypto
    .createHmac(HASH_ALGORITHM, hashSecret)
    .update(voterId)
    .digest('hex');
}

export function generateReceiptId(): string {
  return crypto.randomBytes(8).toString('hex').toUpperCase();
}

export function generateVoteToken(): string {
  return crypto.randomBytes(16).toString('hex');
}
