import { validateNote } from '../../src/validators/note.validator';

describe('Note Validator', () => {
  it('should invalidate undefined or null notes', () => {
    expect(validateNote(undefined)).toEqual({ valid: false, error: 'Completion note is required' });
    expect(validateNote(null as any)).toEqual({ valid: false, error: 'Completion note is required' });
  });

  it('should invalidate non-string types', () => {
    expect(validateNote(123 as any)).toEqual({ valid: false, error: 'Completion note must be a string' });
    expect(validateNote({} as any)).toEqual({ valid: false, error: 'Completion note must be a string' });
  });

  it('should invalidate empty or whitespace-only strings', () => {
    expect(validateNote('')).toEqual({ valid: false, error: 'Completion note cannot be empty or just whitespace' });
    expect(validateNote('   ')).toEqual({ valid: false, error: 'Completion note cannot be empty or just whitespace' });
  });

  it('should invalidate strings shorter than 5 characters (after trimming)', () => {
    expect(validateNote('abc')).toEqual({ valid: false, error: 'Completion note must be at least 5 characters long' });
    expect(validateNote('  abc  ')).toEqual({ valid: false, error: 'Completion note must be at least 5 characters long' });
  });

  it('should invalidate strings longer than 500 characters', () => {
    const longNote = 'a'.repeat(501);
    expect(validateNote(longNote)).toEqual({ valid: false, error: 'Completion note must be at most 500 characters long' });
  });

  it('should validate correctly formatted strings', () => {
    expect(validateNote('Fixed the leaking pipe.')).toEqual({ valid: true });
    expect(validateNote('  Trimmed properly  ')).toEqual({ valid: true });
  });
});
