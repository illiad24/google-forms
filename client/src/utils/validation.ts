import type { LocalQuestion, ValidationError } from '../types';

export function validateFormBuilder(
  title: string,
  questions: LocalQuestion[],
): ValidationError[] {
  const errors: ValidationError[] = [];

  if (!title.trim()) {
    errors.push({ field: 'title', message: 'Form title is required.' });
  }

  if (questions.length === 0) {
    errors.push({ field: 'questions', message: 'At least one question is required.' });
  }

  questions.forEach((q, i) => {
    if (!q.label.trim()) {
      errors.push({ field: `question_${i}_label`, message: `Question ${i + 1}: label is required.` });
    }
    if (q.type === 'MULTIPLE_CHOICE' || q.type === 'CHECKBOX') {
      if (q.options.length < 2) {
        errors.push({
          field: `question_${i}_options`,
          message: `Question ${i + 1}: needs at least 2 options.`,
        });
      }
      q.options.forEach((opt, j) => {
        if (!opt.trim()) {
          errors.push({
            field: `question_${i}_option_${j}`,
            message: `Question ${i + 1}, Option ${j + 1}: cannot be empty.`,
          });
        }
      });
    }
  });

  return errors;
}

export function validateFormFiller(
  questions: { id: string; label: string; required?: boolean | null }[],
  answers: Record<string, string | string[]>,
): ValidationError[] {
  const errors: ValidationError[] = [];

  questions.forEach((q) => {
    if (!q.required) return;
    const answer = answers[q.id];
    const isEmpty =
      answer === undefined ||
      answer === '' ||
      (Array.isArray(answer) && answer.length === 0);
    if (isEmpty) {
      errors.push({ field: q.id, message: `"${q.label}" is required.` });
    }
  });

  return errors;
}
