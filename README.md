# Thoughtful Automation - Package Sorting System

A TypeScript implementation of an automated package sorting system for robotic arms in Thoughtful's automation factory.

## Problem Statement

The robotic sorting system needs to dispatch packages to different stacks based on their physical properties (dimensions and mass).

### Classification Rules

**Bulky Package:**
- Volume (Width × Height × Length) ≥ 1,000,000 cm³, OR
- Any single dimension ≥ 150 cm

**Heavy Package:**
- Mass ≥ 20 kg

### Sorting Logic

- **STANDARD**: Packages that are neither bulky nor heavy
- **SPECIAL**: Packages that are either bulky OR heavy (but not both)
- **REJECTED**: Packages that are both bulky AND heavy

## Installation

```bash
npm install
```

## Usage

### As a Module

```typescript
import { sort, PackageStack } from './packageSorter';

// Standard package
const result1 = sort(50, 50, 50, 10);
console.log(result1); // Output: "STANDARD"

// Bulky package (dimension >= 150 cm)
const result2 = sort(150, 50, 50, 10);
console.log(result2); // Output: "SPECIAL"

// Heavy package (mass >= 20 kg)
const result3 = sort(50, 50, 50, 25);
console.log(result3); // Output: "SPECIAL"

// Rejected package (both bulky and heavy)
const result4 = sort(150, 50, 50, 25);
console.log(result4); // Output: "REJECTED"
```

### Run Demo

```bash
npm run build
npm start
```

## Testing

Run the test suite:

```bash
npm test
```

Run tests with coverage:

```bash
npm run test:coverage
```

### Test Coverage

The test suite includes:
- ✅ Standard package cases
- ✅ Bulky packages (by volume and by dimension)
- ✅ Heavy packages
- ✅ Rejected packages (both bulky and heavy)
- ✅ Boundary value testing (exactly at thresholds)
- ✅ Edge cases (zero values, very large values)
- ✅ Input validation (negative values)

## API Reference

### `sort(width: number, height: number, length: number, mass: number): PackageStack`

Sorts a package into the appropriate stack based on its dimensions and mass.

**Parameters:**
- `width` (number): Package width in centimeters
- `height` (number): Package height in centimeters
- `length` (number): Package length in centimeters
- `mass` (number): Package mass in kilograms

**Returns:** `PackageStack` enum value (`STANDARD`, `SPECIAL`, or `REJECTED`)

**Throws:** `Error` if any parameter is negative

**Example:**
```typescript
const stack = sort(100, 100, 100, 20);
// Returns: PackageStack.REJECTED
```

## Implementation Details

- **Language**: TypeScript with strict mode enabled
- **Testing**: Jest with comprehensive test coverage
- **Code Quality**: Type-safe implementation with input validation
- **Time Complexity**: O(1) - constant time classification
- **Space Complexity**: O(1) - no additional data structures

## Project Structure

```
thoughtful/
├── src/
│   ├── packageSorter.ts    # Core sorting logic
│   └── index.ts            # Demo/CLI interface
├── tests/
│   └── packageSorter.test.ts  # Comprehensive test suite
├── package.json
├── tsconfig.json
├── jest.config.js
└── README.md
```

## Development

Build the project:

```bash
npm run build
```

The compiled JavaScript will be output to the `dist/` directory.

## License

MIT
