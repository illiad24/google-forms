import { describe, it, expect } from 'vitest';
import { validateFormBuilder, validateFormFiller } from './validation';
import type { LocalQuestion } from '../types';

// ─── helpers ──────────────────────────────────────────────────────────────────

function makeQuestion(overrides: Partial<LocalQuestion> = {}): LocalQuestion {
  return {
    id: 'q1',
    label: 'Sample question',
    type: 'TEXT',
    options: [],
    required: false,
    ...overrides,
  };
}

// ─── validateFormBuilder ───────────────────────────────────────────────────────

describe('validateFormBuilder', () => {
  it('returns no errors for a valid form', () => {
    const errors = validateFormBuilder('My Form', [makeQuestion()]);
    expect(errors).toHaveLength(0);
  });

  it('requires a non-empty title', () => {
    const errors = validateFormBuilder('   ', [makeQuestion()]);
    expect(errors.some((e) => e.field === 'title')).toBe(true);
  });

  it('requires at least one question', () => {
    const errors = validateFormBuilder('Title', []);
    expect(errors.some((e) => e.field === 'questions')).toBe(true);
  });

  it('requires each question to have a label', () => {
    const errors = validateFormBuilder('Title', [makeQuestion({ label: '' })]);
    expect(errors.some((e) => e.field === 'question_0_label')).toBe(true);
  });

  it('requires at least 2 options for MULTIPLE_CHOICE', () => {
    const q = makeQuestion({ type: 'MULTIPLE_CHOICE', options: ['Only one'] });
    const errors = validateFormBuilder('Title', [q]);
    expect(errors.some((e) => e.field === 'question_0_options')).toBe(true);
  });

  it('requires at least 2 options for CHECKBOX', () => {
    const q = makeQuestion({ type: 'CHECKBOX', options: ['A'] });
    const errors = validateFormBuilder('Title', [q]);
    expect(errors.some((e) => e.field === 'question_0_options')).toBe(true);
  });

  it('passes MULTIPLE_CHOICE with 2+ options', () => {
    const q = makeQuestion({ type: 'MULTIPLE_CHOICE', options: ['A', 'B'] });
    const errors = validateFormBuilder('Title', [q]);
    expect(errors).toHaveLength(0);
  });

  it('flags empty option values', () => {
    const q = makeQuestion({ type: 'CHECKBOX', options: ['A', ''] });
    const errors = validateFormBuilder('Title', [q]);
    expect(errors.some((e) => e.field === 'question_0_option_1')).toBe(true);
  });

  it('can return multiple errors at once', () => {
    const errors = validateFormBuilder('', []);
    expect(errors.length).toBeGreaterThanOrEqual(2);
  });
});

// ─── validateFormFiller ────────────────────────────────────────────────────────

describe('validateFormFiller', () => {
  const questions = [
    { id: 'q1', label: 'Name', required: true },
    { id: 'q2', label: 'Optional', required: false },
    { id: 'q3', label: 'Hobbies', required: true },
  ];

  it('returns no errors when all required fields are answered', () => {
    const answers = { q1: 'Alice', q3: ['reading'] };
    expect(validateFormFiller(questions, answers)).toHaveLength(0);
  });

  it('flags missing required string answer', () => {
    const errors = validateFormFiller(questions, { q3: ['reading'] });
    expect(errors.some((e) => e.field === 'q1')).toBe(true);
  });

  it('flags empty string as unanswered', () => {
    const errors = validateFormFiller(questions, { q1: '', q3: ['x'] });
    expect(errors.some((e) => e.field === 'q1')).toBe(true);
  });

  it('flags empty array as unanswered for checkbox questions', () => {
    const errors = validateFormFiller(questions, { q1: 'Alice', q3: [] });
    expect(errors.some((e) => e.field === 'q3')).toBe(true);
  });

  it('does not flag optional unanswered fields', () => {
    const answers = { q1: 'Alice', q3: ['x'] };
    const errors = validateFormFiller(questions, answers);
    expect(errors.some((e) => e.field === 'q2')).toBe(false);
  });

  it('returns no errors when form has no required questions', () => {
    const optional = [{ id: 'q1', label: 'Anything', required: false }];
    expect(validateFormFiller(optional, {})).toHaveLength(0);
  });
});
