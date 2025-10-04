import {
  validateAddress,
  validateTokenId,
  validatePrice,
  validateDate,
  sanitizeString,
} from '../../util/validation';

describe('Validation Utilities', () => {
  describe('validateAddress', () => {
    it('should validate correct Ethereum addresses', () => {
      const validAddresses = [
        '0x742d35Cc6634C0532925a3b8D4C9db96C4b4d8b6',
        '0x0000000000000000000000000000000000000000',
        '0xFFFFFFFFFFFFFFFFFFFFFFFFFFFFFFFFFFFFFFFF',
      ];

      validAddresses.forEach(address => {
        const result = validateAddress(address);
        expect(result.isValid).toBe(true);
        expect(result.error).toBeUndefined();
      });
    });

    it('should reject invalid Ethereum addresses', () => {
      const invalidAddresses = [
        '',
        '0x742d35Cc6634C0532925a3b8D4C9db96C4b4d8b', // Too short
        '0x742d35Cc6634C0532925a3b8D4C9db96C4b4d8b6G', // Invalid character
        '742d35Cc6634C0532925a3b8D4C9db96C4b4d8b6', // Missing 0x
        '0xGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGG', // Invalid hex
      ];

      invalidAddresses.forEach(address => {
        const result = validateAddress(address);
        expect(result.isValid).toBe(false);
        expect(result.error).toBeDefined();
      });
    });
  });

  describe('validateTokenId', () => {
    it('should validate correct token IDs', () => {
      const validTokenIds = ['0', '1', '123', '999999'];

      validTokenIds.forEach(tokenId => {
        const result = validateTokenId(tokenId);
        expect(result.isValid).toBe(true);
        expect(result.error).toBeUndefined();
      });
    });

    it('should reject invalid token IDs', () => {
      const invalidTokenIds = [
        '',
        '-1',
        '1.5',
        'abc',
        '1a',
        '0x123',
      ];

      invalidTokenIds.forEach(tokenId => {
        const result = validateTokenId(tokenId);
        expect(result.isValid).toBe(false);
        expect(result.error).toBeDefined();
      });
    });
  });

  describe('validatePrice', () => {
    it('should validate correct prices', () => {
      const validPrices = ['0', '0.1', '1', '1.5', '100', '999999'];

      validPrices.forEach(price => {
        const result = validatePrice(price);
        expect(result.isValid).toBe(true);
        expect(result.error).toBeUndefined();
      });
    });

    it('should reject invalid prices', () => {
      const invalidPrices = [
        '',
        '-1',
        'abc',
        '1000001', // Over limit
        '1.2.3',
      ];

      invalidPrices.forEach(price => {
        const result = validatePrice(price);
        expect(result.isValid).toBe(false);
        expect(result.error).toBeDefined();
      });
    });
  });

  describe('validateDate', () => {
    it('should validate future dates', () => {
      const futureDate = new Date();
      futureDate.setDate(futureDate.getDate() + 1);
      const futureDateString = futureDate.toISOString().slice(0, 16);

      const result = validateDate(futureDateString);
      expect(result.isValid).toBe(true);
      expect(result.error).toBeUndefined();
    });

    it('should reject past dates', () => {
      const pastDate = new Date();
      pastDate.setDate(pastDate.getDate() - 1);
      const pastDateString = pastDate.toISOString().slice(0, 16);

      const result = validateDate(pastDateString);
      expect(result.isValid).toBe(false);
      expect(result.error).toBeDefined();
    });

    it('should reject invalid date formats', () => {
      const invalidDates = ['', 'invalid', '2023-13-01', '2023-01-32'];

      invalidDates.forEach(date => {
        const result = validateDate(date);
        expect(result.isValid).toBe(false);
        expect(result.error).toBeDefined();
      });
    });
  });

  describe('sanitizeString', () => {
    it('should sanitize potentially dangerous strings', () => {
      const dangerousInputs = [
        '<script>alert("xss")</script>',
        'Hello<script>world</script>',
        'Normal text',
        'Text with < and > symbols',
      ];

      const expectedOutputs = [
        'scriptalert("xss")/script',
        'Helloscriptworld/script',
        'Normal text',
        'Text with  and  symbols',
      ];

      dangerousInputs.forEach((input, index) => {
        const result = sanitizeString(input);
        expect(result).toBe(expectedOutputs[index]);
      });
    });

    it('should limit string length', () => {
      const longString = 'a'.repeat(2000);
      const result = sanitizeString(longString);
      expect(result.length).toBeLessThanOrEqual(1000);
    });

    it('should handle non-string inputs', () => {
      const nonStringInputs = [null, undefined, 123, {}, []];

      nonStringInputs.forEach(input => {
        const result = sanitizeString(input as any);
        expect(result).toBe('');
      });
    });
  });
});

