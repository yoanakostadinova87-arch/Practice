import type { InvalidEntry, ServiceRequest } from './types';

export class ValidationError extends Error {
  constructor(public readonly field: string, message: string) {
    super(message);
    this.name = 'ValidationError';
  }
}

// Turn one unknown value from the file into a ServiceRequest, or throw a ValidationError.
// Rules: id is an integer, title has at least 5 characters, category is a non-empty string,
// priority is an integer 1-5, status is one of the Status values, hoursOpen is a number >= 0.
export function toRequest(value: unknown): ServiceRequest {
  if (typeof value !== 'object' || value === null) {
    throw new Error('Must be an object');
  }
  const v = value as Record<string, unknown>;
  if (typeof v.id !== 'number') {
    throw new Error(`${v.id} - Must be a number`);
  }

  if (typeof v.title !== 'string' || v.title.length < 5) {
    throw new Error('At least 5 characters');
  }

  if (typeof v.priority !== 'number' || v.priority < 1 || v.priority > 5) {
    throw new Error('Priority not in range 1-5');
  }

  if (v.status != 'Submitted' && v.status != 'In Review' && v.status !=  'Resolved') {
    throw new Error('Status is not within expected values.');
  }

  if (typeof v.hoursOpen !== 'number' || v.hoursOpen < 0) {
    throw new Error('Cannot have negative hours open.');
  }

  return v as ServiceRequest;
}

// Validate every item. Valid ones go to `valid`, the rest to `invalid` with their index.
// Only catch ValidationError: anything else is a bug and must not be swallowed.
export function validateAll(data: unknown[]) {

  const validRequests: ServiceRequest[] = [];
  const invalidRequests: unknown[] = [];

  if (!Array.isArray(data)){
    throw new Error('Input must be an array');
  }

  for(let i = 0; i < data.length; i ++) {
    try {
      validRequests.push(toRequest(data[i]));
    } catch(e) {
      invalidRequests.push(data[i]);
    }
  }

  return {valid: validRequests, invalid: invalidRequests}
}