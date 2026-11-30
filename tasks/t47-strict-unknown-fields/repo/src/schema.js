export function validateUserInput(obj) {
  const errors = [];
  if (!obj || typeof obj !== 'object') return { valid: false, errors: ['object required'], unknownFields: [] };
  if (typeof obj.name !== 'string' || !obj.name) errors.push('name required');
  if (typeof obj.email !== 'string' || !obj.email) errors.push('email required');
  if (obj.role !== undefined && typeof obj.role !== 'string') errors.push('role must be string');
  return { valid: errors.length === 0, errors, unknownFields: [] };
}
