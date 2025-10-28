/**
 * Package stack categories for the robotic sorting system
 */
export enum PackageStack {
  STANDARD = 'STANDARD',
  SPECIAL = 'SPECIAL',
  REJECTED = 'REJECTED'
}

/**
 * Threshold values for package classification
 */
const VOLUME_THRESHOLD = 1_000_000; // cm³
const DIMENSION_THRESHOLD = 150; // cm
const MASS_THRESHOLD = 20; // kg

/**
 * Sorts packages into appropriate stacks based on their dimensions and mass.
 *
 * Classification rules:
 * - Bulky: volume >= 1,000,000 cm³ OR any dimension >= 150 cm
 * - Heavy: mass >= 20 kg
 *
 * Sorting logic:
 * - REJECTED: both bulky AND heavy
 * - SPECIAL: either bulky OR heavy (but not both)
 * - STANDARD: neither bulky nor heavy
 *
 * @param width - Package width in centimeters
 * @param height - Package height in centimeters
 * @param length - Package length in centimeters
 * @param mass - Package mass in kilograms
 * @returns The stack category where the package should be dispatched
 * @throws Error if any parameter is negative
 */
export function sort(
  width: number,
  height: number,
  length: number,
  mass: number
): PackageStack {
  // Input validation
  if (width < 0 || height < 0 || length < 0 || mass < 0) {
    throw new Error('Package dimensions and mass must be non-negative');
  }

  // Calculate volume
  const volume = width * height * length;

  // Determine if package is bulky
  const isBulky =
    volume >= VOLUME_THRESHOLD ||
    width >= DIMENSION_THRESHOLD ||
    height >= DIMENSION_THRESHOLD ||
    length >= DIMENSION_THRESHOLD;

  // Determine if package is heavy
  const isHeavy = mass >= MASS_THRESHOLD;

  // Apply sorting logic
  if (isBulky && isHeavy) {
    return PackageStack.REJECTED;
  }

  if (isBulky || isHeavy) {
    return PackageStack.SPECIAL;
  }

  return PackageStack.STANDARD;
}
