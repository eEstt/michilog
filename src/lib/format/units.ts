/** Persist mass in grams; display kilograms. */
export function gramsToKilograms(grams: number): number {
  return grams / 1000;
}

/** Persist length in millimeters; display centimeters. */
export function millimetersToCentimeters(millimeters: number): number {
  return millimeters / 10;
}
