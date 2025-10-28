import { sort, PackageStack } from './packageSorter';

/**
 * Demo usage of the package sorting system
 */
function demo() {
  console.log('Thoughtful Automation - Package Sorting System\n');

  const testPackages = [
    { width: 50, height: 50, length: 50, mass: 10, expected: 'STANDARD' },
    { width: 150, height: 50, length: 50, mass: 10, expected: 'SPECIAL (bulky by dimension)' },
    { width: 100, height: 100, length: 100, mass: 10, expected: 'SPECIAL (bulky by volume)' },
    { width: 50, height: 50, length: 50, mass: 25, expected: 'SPECIAL (heavy)' },
    { width: 150, height: 50, length: 50, mass: 25, expected: 'REJECTED (bulky + heavy)' }
  ];

  testPackages.forEach((pkg, index) => {
    const result = sort(pkg.width, pkg.height, pkg.length, pkg.mass);
    console.log(`Package ${index + 1}:`);
    console.log(`  Dimensions: ${pkg.width}x${pkg.height}x${pkg.length} cm, Mass: ${pkg.mass} kg`);
    console.log(`  Stack: ${result} - ${pkg.expected}`);
    console.log();
  });
}

// Run demo if this file is executed directly
if (require.main === module) {
  demo();
}

export { sort, PackageStack };
