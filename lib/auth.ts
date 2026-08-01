import { SECRET_PASSWORD } from "./config";

/**
 * Validates the user input password against the secret password.
 * Case-insensitive comparison with whitespace trimming for user convenience.
 */
export function validatePassword(inputPassword: string): boolean {
  if (!inputPassword) return false;
  return inputPassword.trim().toLowerCase() === SECRET_PASSWORD.toLowerCase();
}
