export class ZKAegisError extends Error {
  constructor(
    message: string,
    public code: string,
    public details?: any
  ) {
    super(message);
    this.name = 'ZKAegisError';
    Object.setPrototypeOf(this, ZKAegisError.prototype);
  }
}

export class NetworkError extends ZKAegisError {
  constructor(message: string, details?: any) {
    super(message, 'NETWORK_ERROR', details);
    this.name = 'NetworkError';
  }
}

export class WalletError extends ZKAegisError {
  constructor(message: string, details?: any) {
    super(message, 'WALLET_ERROR', details);
    this.name = 'WalletError';
  }
}

export class ProofError extends ZKAegisError {
  constructor(message: string, details?: any) {
    super(message, 'PROOF_ERROR', details);
    this.name = 'ProofError';
  }
}

export class MixerError extends ZKAegisError {
  constructor(message: string, details?: any) {
    super(message, 'MIXER_ERROR', details);
    this.name = 'MixerError';
  }
}

export class ValidationError extends ZKAegisError {
  constructor(message: string, details?: any) {
    super(message, 'VALIDATION_ERROR', details);
    this.name = 'ValidationError';
  }
}
