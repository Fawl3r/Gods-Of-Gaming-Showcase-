/**
 * Input validation utilities for security and data integrity
 */

export interface ValidationResult {
  isValid: boolean;
  error?: string;
}

export class ValidationError extends Error {
  constructor(message: string) {
    super(message);
    this.name = 'ValidationError';
  }
}

/**
 * Validates Ethereum address format
 */
export function validateAddress(address: string): ValidationResult {
  if (!address) {
    return { isValid: false, error: 'Address is required' };
  }

  if (!/^0x[a-fA-F0-9]{40}$/.test(address)) {
    return { isValid: false, error: 'Invalid Ethereum address format' };
  }

  return { isValid: true };
}

/**
 * Validates token ID format
 */
export function validateTokenId(tokenId: string): ValidationResult {
  if (!tokenId) {
    return { isValid: false, error: 'Token ID is required' };
  }

  if (!/^\d+$/.test(tokenId)) {
    return { isValid: false, error: 'Token ID must be a positive integer' };
  }

  return { isValid: true };
}

/**
 * Validates price input
 */
export function validatePrice(price: string): ValidationResult {
  if (!price) {
    return { isValid: false, error: 'Price is required' };
  }

  const numPrice = parseFloat(price);
  if (isNaN(numPrice) || numPrice < 0) {
    return { isValid: false, error: 'Price must be a valid positive number' };
  }

  if (numPrice > 1000000) {
    return { isValid: false, error: 'Price cannot exceed 1,000,000' };
  }

  return { isValid: true };
}

/**
 * Sanitizes string input to prevent XSS
 */
export function sanitizeString(input: string): string {
  if (typeof input !== 'string') {
    return '';
  }

  return input
    .replace(/[<>]/g, '') // Remove potential HTML tags
    .trim()
    .slice(0, 1000); // Limit length
}

/**
 * Validates date input
 */
export function validateDate(date: string): ValidationResult {
  if (!date) {
    return { isValid: false, error: 'Date is required' };
  }

  const inputDate = new Date(date);
  const now = new Date();

  if (isNaN(inputDate.getTime())) {
    return { isValid: false, error: 'Invalid date format' };
  }

  if (inputDate < now) {
    return { isValid: false, error: 'Date must be in the future' };
  }

  return { isValid: true };
}
