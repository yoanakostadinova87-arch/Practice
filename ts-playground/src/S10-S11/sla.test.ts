import { describe, test, expect } from 'vitest';
import { slaHours, isOverdue } from './sla';
import { toRequest } from './validation';

describe('sla tests', () => {

    test('returns 4 hours for priority 1', () => {
        expect(slaHours(1)).toBe(4);
    });

    test('throws for priority 0', () => {
  expect(() => slaHours(0)).toThrow("Bad priority: 0");

});

 test.each([
        { id: 1, title: 'Street light', category: "Lights", priority: 1, status: 'Submitted', hoursOpen: 5, },
        { id: 2, title: 'Street light', category: "Lights", priority: 1, status: 'Submitted', hoursOpen: 5, },
        { id: 3, title: 'Street light', category: "Lights", priority: 1, status: 'Submitted', hoursOpen: 5, },
        { id: 4, title: 'Street light', category: "Lights", priority: 1, status: 'Submitted', hoursOpen: 5, },
        { id: 5, title: 'Street light', category: "Lights", priority: 1, status: 'Submitted', hoursOpen: 5, },
    ])('Request Parsing for valid requests by priority: $priority', (request: unknown) => {
        expect(() => { toRequest(request) }).not.toThrow(Error);
        expect(toRequest(request)).toBeDefined();
    });
});