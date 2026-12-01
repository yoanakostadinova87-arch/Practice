import { describe, test, expect } from 'vitest';
import { slaHours, isOverdue } from './sla';

describe('sla tests', () => {

    test('returns 4 hours for priority 1', () => {
        expect(slaHours(1)).toBe(4);
    });

    test('throws for priority 0', () => {
  expect(() => slaHours(0)).toThrow("Bad priority: 0");

});
});