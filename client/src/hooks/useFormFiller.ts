import { useState, useCallback } from 'react';
import { useGetFormQuery, useSubmitResponseMutation } from '../store/api/formsApi';
import { validateFormFiller } from '../utils/validation';
import type { GetFormQuery } from '../store/api/generated';
import type { ValidationError } from '../types';

type FormData = NonNullable<GetFormQuery['form']>;

interface UseFormFillerResult {
  form: FormData | null;
  answers: Record<string, string | string[]>;
  isLoading: boolean;
  isSubmitting: boolean;
  isSubmitted: boolean;
  loadError: string | null;
  submitError: string | null;
  validationErrors: ValidationError[];
  updateAnswer: (questionId: string, value: string | string[]) => void;
  submitForm: () => Promise<void>;
}

export function useFormFiller(formId: string): UseFormFillerResult {
  const { data, isLoading, error: loadError } = useGetFormQuery({ id: formId });
  const [submitResponse, { isLoading: isSubmitting }] = useSubmitResponseMutation();

  const [answers, setAnswers] = useState<Record<string, string | string[]>>({});
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [submitError, setSubmitError] = useState<string | null>(null);
  const [validationErrors, setValidationErrors] = useState<ValidationError[]>([]);

  const updateAnswer = useCallback((questionId: string, value: string | string[]) => {
    setAnswers((prev) => ({ ...prev, [questionId]: value }));
    setValidationErrors((prev) => prev.filter((e) => e.field !== questionId));
  }, []);

  const submitForm = useCallback(async () => {
    if (!data?.form) return;

    const errors = validateFormFiller(data.form.questions, answers);
    if (errors.length > 0) {
      setValidationErrors(errors);
      return;
    }
    setValidationErrors([]);
    setSubmitError(null);

    try {
      await submitResponse({
        formId,
        answers: Object.entries(answers).map(([questionId, value]) => ({
          questionId,
          value: Array.isArray(value) ? value : [value],
        })),
      }).unwrap();
      setIsSubmitted(true);
    } catch {
      setSubmitError('Failed to submit. Please try again.');
    }
  }, [data, answers, formId, submitResponse]);

  return {
    form: data?.form ?? null,
    answers,
    isLoading,
    isSubmitting,
    isSubmitted,
    loadError: loadError ? 'Failed to load form.' : null,
    submitError,
    validationErrors,
    updateAnswer,
    submitForm,
  };
}
