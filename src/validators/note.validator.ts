export function validateNote(note: string | undefined): {
  valid: boolean;
  error?: string;
} {
  if (note === undefined || note === null) {
    return { valid: false, error: "Completion note is required" };
  }

  if (typeof note !== "string") {
    return { valid: false, error: "Completion note must be a string" };
  }

  const trimmedNote = note.trim();

  if (trimmedNote.length === 0) {
    return {
      valid: false,
      error: "Completion note cannot be empty or just whitespace",
    };
  }

  if (trimmedNote.length < 5) {
    return {
      valid: false,
      error: "Completion note must be at least 5 characters long",
    };
  }

  if (trimmedNote.length > 500) {
    return {
      valid: false,
      error: "Completion note must be at most 500 characters long",
    };
  }

  return { valid: true };
}
