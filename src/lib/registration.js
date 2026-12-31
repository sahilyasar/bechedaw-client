export function registrationError({ name, image, password }) {
  if (!name?.trim()) return "Enter your full name.";
  if (image && (!URL.canParse(image) || !["https:", "http:"].includes(new URL(image).protocol))) {
    return "Enter a valid profile photo URL starting with https:// or http://.";
  }
  if (typeof password !== "string" || password.length < 6 || !/[A-Z]/.test(password) || !/[a-z]/.test(password)) {
    return "Use at least 6 characters with uppercase and lowercase letters.";
  }
}
