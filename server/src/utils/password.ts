
// Shared validation message for rejected passwords.
export const passwordPolicyMessage =
  'Password must contain at least 8 characters, one uppercase letter, one lowercase letter, one number and one special character.';

// Enforce the password policy before accepting a new password.
export function isStrongPassword(password: string): boolean {
  return (
    password.length >= 8 &&
    /[A-Z]/.test(password) &&
    /[a-z]/.test(password) &&
    /[0-9]/.test(password) &&
    /[^A-Za-z0-9\s]/.test(password)
  );
}
