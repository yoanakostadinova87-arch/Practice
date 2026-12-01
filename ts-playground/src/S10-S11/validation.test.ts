import { describe, test, expect } from 'vitest';
import { toRequest } from './validation';

const validRequest = {
    id: 1,
    title: 'Fix pothole',
    priority: 3,
    status: 'Submitted',
    hoursOpen: 12,
};

describe('object validation test', () => {
    test.each([
        null,
        undefined,
        [],
        'request',
        123,
        true,
    ])('throws when value is not a valid object: \n $value', (value) => {
        expect(() => toRequest(value)).toThrow('Must be an object');
    });
});

describe('priority validation test', () => {
    test.each([1, 3, 5])('accept prioriti in range 1-5', (priority) => {
        expect(() => toRequest({ ...validRequest, priority, })).not.toThrow();
    });

    test.each([0, 6])('throws when priority %i is outside 1-5', (priority) => {
        expect(() => toRequest({ ...validRequest, priority })).toThrow('Priority not in range 1-5.');
    });
    
});

describe('hoursOpen validation test', () => {

    test('accepts positive number', () => {
        expect(() => toRequest({ ...validRequest, hoursOpen: 2 })).not.toThrow();
    });
     test('throws when hoursOpen is negative', () => {
        expect(() => toRequest({ ...validRequest, hoursOpen: -1 })).toThrow('Cannot have negative hours open.');
    });
});