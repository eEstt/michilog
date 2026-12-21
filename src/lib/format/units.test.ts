import { describe, expect, it } from 'vitest';
import { gramsToKilograms, millimetersToCentimeters } from './units';

describe('unit presentation conversions', () => {
  it('converts grams to kilograms', () => {
    expect(gramsToKilograms(4250)).toBe(4.25);
  });

  it('converts millimeters to centimeters', () => {
    expect(millimetersToCentimeters(315)).toBe(31.5);
  });
});
