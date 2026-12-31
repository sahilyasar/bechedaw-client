export function registrationError({ name, password }) {
  if (!name?.trim()) return "Enter your full name.";
  if (typeof password !== "string" || password.length < 6 || !/[A-Z]/.test(password) || !/[a-z]/.test(password)) {
    return "Use at least 6 characters with uppercase and lowercase letters.";
  }
}
