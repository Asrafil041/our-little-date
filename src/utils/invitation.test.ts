import { afterEach, describe, expect, it, vi } from 'vitest';
import { emptyDatePlan } from '../types';
import { buildMessage, normalizeWhatsAppNumber, prettyDate } from './invitation';

afterEach(() => {
  vi.unstubAllGlobals();
});

describe('buildMessage', () => {
  it('does not append the current page URL', () => {
    vi.stubGlobal('window', { location: { href: 'http://localhost:5173/' } });

    expect(buildMessage(emptyDatePlan)).not.toContain('localhost');
  });
});

describe('normalizeWhatsAppNumber', () => {
  it('converts an Indonesian number beginning with 0', () => {
    expect(normalizeWhatsAppNumber('0812-3456-7890')).toBe('6281234567890');
  });

  it('keeps an international Indonesian number', () => {
    expect(normalizeWhatsAppNumber('+62 812 3456 7890')).toBe('6281234567890');
  });

  it('adds the Indonesian country code to a number beginning with 8', () => {
    expect(normalizeWhatsAppNumber('81234567890')).toBe('6281234567890');
  });
});

describe('prettyDate', () => {
  it('formats a calendar date using Indonesian locale', () => {
    expect(prettyDate('2026-12-15')).toContain('15 Desember 2026');
  });

  it('returns a safe fallback for invalid input', () => {
    expect(prettyDate('not-a-date')).toBe('Belum dipilih');
    expect(prettyDate('')).toBe('Belum dipilih');
  });
});
