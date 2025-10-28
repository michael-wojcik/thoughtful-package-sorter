import { sort, PackageStack } from '../src/packageSorter';

describe('Package Sorter', () => {
  describe('STANDARD packages', () => {
    it('should classify a small, light package as STANDARD', () => {
      const result = sort(50, 50, 50, 10);
      expect(result).toBe(PackageStack.STANDARD);
    });

    it('should classify package just below all thresholds as STANDARD', () => {
      // Volume: 99 * 99 * 99 = 970,299 cm³ (< 1,000,000)
      // Dimensions: all < 150 cm
      // Mass: 19 kg (< 20)
      const result = sort(99, 99, 99, 19);
      expect(result).toBe(PackageStack.STANDARD);
    });
  });

  describe('SPECIAL packages - Bulky only', () => {
    it('should classify package with volume >= 1,000,000 cm³ as SPECIAL', () => {
      // Volume: 100 * 100 * 100 = 1,000,000 cm³
      const result = sort(100, 100, 100, 10);
      expect(result).toBe(PackageStack.SPECIAL);
    });

    it('should classify package with volume just over threshold as SPECIAL', () => {
      // Volume: 100 * 100 * 101 = 1,010,000 cm³
      const result = sort(100, 100, 101, 10);
      expect(result).toBe(PackageStack.SPECIAL);
    });

    it('should classify package with width >= 150 cm as SPECIAL', () => {
      const result = sort(150, 50, 50, 10);
      expect(result).toBe(PackageStack.SPECIAL);
    });

    it('should classify package with height >= 150 cm as SPECIAL', () => {
      const result = sort(50, 150, 50, 10);
      expect(result).toBe(PackageStack.SPECIAL);
    });

    it('should classify package with length >= 150 cm as SPECIAL', () => {
      const result = sort(50, 50, 150, 10);
      expect(result).toBe(PackageStack.SPECIAL);
    });

    it('should classify package with any dimension > 150 cm as SPECIAL', () => {
      const result = sort(200, 30, 40, 15);
      expect(result).toBe(PackageStack.SPECIAL);
    });
  });

  describe('SPECIAL packages - Heavy only', () => {
    it('should classify package with mass >= 20 kg as SPECIAL', () => {
      const result = sort(50, 50, 50, 20);
      expect(result).toBe(PackageStack.SPECIAL);
    });

    it('should classify package with mass > 20 kg as SPECIAL', () => {
      const result = sort(50, 50, 50, 25);
      expect(result).toBe(PackageStack.SPECIAL);
    });

    it('should classify heavy but not bulky package as SPECIAL', () => {
      const result = sort(30, 30, 30, 100);
      expect(result).toBe(PackageStack.SPECIAL);
    });
  });

  describe('REJECTED packages - Both bulky and heavy', () => {
    it('should classify package that is both bulky (by volume) and heavy as REJECTED', () => {
      // Volume: 100 * 100 * 100 = 1,000,000 cm³, Mass: 20 kg
      const result = sort(100, 100, 100, 20);
      expect(result).toBe(PackageStack.REJECTED);
    });

    it('should classify package that is both bulky (by dimension) and heavy as REJECTED', () => {
      const result = sort(150, 50, 50, 20);
      expect(result).toBe(PackageStack.REJECTED);
    });

    it('should classify large and heavy package as REJECTED', () => {
      const result = sort(200, 100, 100, 50);
      expect(result).toBe(PackageStack.REJECTED);
    });
  });

  describe('Boundary cases', () => {
    it('should handle volume exactly at 1,000,000 cm³ threshold as bulky', () => {
      // Volume: 100 * 100 * 100 = 1,000,000 cm³ exactly
      const result = sort(100, 100, 100, 10);
      expect(result).toBe(PackageStack.SPECIAL);
    });

    it('should handle volume just below 1,000,000 cm³ threshold as not bulky', () => {
      // Volume: 100 * 100 * 99 = 990,000 cm³
      const result = sort(100, 100, 99, 10);
      expect(result).toBe(PackageStack.STANDARD);
    });

    it('should handle dimension exactly at 150 cm threshold as bulky', () => {
      const result = sort(150, 50, 50, 10);
      expect(result).toBe(PackageStack.SPECIAL);
    });

    it('should handle dimension just below 150 cm threshold as not bulky', () => {
      const result = sort(149, 50, 50, 10);
      expect(result).toBe(PackageStack.STANDARD);
    });

    it('should handle mass exactly at 20 kg threshold as heavy', () => {
      const result = sort(50, 50, 50, 20);
      expect(result).toBe(PackageStack.SPECIAL);
    });

    it('should handle mass just below 20 kg threshold as not heavy', () => {
      const result = sort(50, 50, 50, 19.99);
      expect(result).toBe(PackageStack.STANDARD);
    });
  });

  describe('Edge cases', () => {
    it('should handle zero dimensions', () => {
      const result = sort(0, 0, 0, 10);
      expect(result).toBe(PackageStack.STANDARD);
    });

    it('should handle zero mass', () => {
      const result = sort(50, 50, 50, 0);
      expect(result).toBe(PackageStack.STANDARD);
    });

    it('should handle all zeros', () => {
      const result = sort(0, 0, 0, 0);
      expect(result).toBe(PackageStack.STANDARD);
    });

    it('should handle very large dimensions', () => {
      const result = sort(1000, 1000, 1000, 100);
      expect(result).toBe(PackageStack.REJECTED);
    });
  });

  describe('Input validation', () => {
    it('should throw error for negative width', () => {
      expect(() => sort(-10, 50, 50, 10)).toThrow('Package dimensions and mass must be non-negative');
    });

    it('should throw error for negative height', () => {
      expect(() => sort(50, -10, 50, 10)).toThrow('Package dimensions and mass must be non-negative');
    });

    it('should throw error for negative length', () => {
      expect(() => sort(50, 50, -10, 10)).toThrow('Package dimensions and mass must be non-negative');
    });

    it('should throw error for negative mass', () => {
      expect(() => sort(50, 50, 50, -10)).toThrow('Package dimensions and mass must be non-negative');
    });
  });
});
