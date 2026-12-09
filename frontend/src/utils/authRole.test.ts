import { describe, expect, it } from 'vitest';
import { canChangePayments, deriveIsAdmin } from './authRole';


describe('deriveIsAdmin', () => {
  it('treats the creator of a company as admin although the global role is staff', () => {
    expect(deriveIsAdmin('admin', 'staff')).toBe(true);
  });


  it('lets the company role demote a globally admin user', () => {
    expect(deriveIsAdmin('staff', 'admin')).toBe(false);
  });


  it('falls back to the global role when no company role is known', () => {
    expect(deriveIsAdmin(null, 'admin')).toBe(true);
    expect(deriveIsAdmin(undefined, 'staff')).toBe(false);
  });


  it('is false before /auth/me has answered', () => {
    expect(deriveIsAdmin(null, null)).toBe(false);
  });
});

describe('canChangePayments', () => {
  it('allows admins to change a payment', () => {
    expect(canChangePayments('admin')).toBe(true);
  });

  it('allows managers to change a payment', () => {
    expect(canChangePayments('manager')).toBe(true);
  });

  it('does not allow staff to change a payment', () => {
    expect(canChangePayments('staff')).toBe(false);
  });

  it('does not allow an unknown role to change a payment', () => {
    expect(canChangePayments(null)).toBe(false);
    expect(canChangePayments(undefined)).toBe(false);
  });
});
