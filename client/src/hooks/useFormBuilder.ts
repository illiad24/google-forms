import { useState, useCallback } from 'react';
import { useNavigate } from 'react-router-dom';
import { useCreateFormMutation } from '../store/api/formsApi';
import { validateFormBuilder } from '../utils/validation';
import type { LocalQuestion, ValidationError } from '../types';
import type { QuestionType } from '../store/api/generated';

let questionCounter = 0;

function createQuestion(type: QuestionType): LocalQuestion {
  return {
    id: `local_${++questionCounter}`,
    label: '',
    type,
    options: type === 'MULTIPLE_CHOICE' || type === 'CHECKBOX' ? ['', ''] : [],
    required: false,
  };
}

interface UseFormBuilderResult {
  title: string;
  description: string;
  questions: LocalQuestion[];
  errors: ValidationError[];
  isSaving: boolean;
  setTitle: (value: string) => void;
  setDescription: (value: string) => void;
  addQuestion: (type: QuestionType) => void;
  removeQuestion: (index: number) => void;
  updateQuestion: (index: number, data: Partial<LocalQuestion>) => void;
  addOption: (questionIndex: number) => void;
  removeOption: (questionIndex: number, optionIndex: number) => void;
  updateOption: (questionIndex: number, optionIndex: number, value: string) => void;
  saveForm: () => Promise<void>;
}

export function useFormBuilder(): UseFormBuilderResult {
  const navigate = useNavigate();
  const [createForm, { isLoading: isSaving }] = useCreateFormMutation();

  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');
  const [questions, setQuestions] = useState<LocalQuestion[]>([]);
  const [errors, setErrors] = useState<ValidationError[]>([]);

  const addQuestion = useCallback((type: QuestionType) => {
    setQuestions((prev) => [...prev, createQuestion(type)]);
  }, []);

  const removeQuestion = useCallback((index: number) => {
    setQuestions((prev) => prev.filter((_, i) => i !== index));
  }, []);

  const updateQuestion = useCallback((index: number, data: Partial<LocalQuestion>) => {
    setQuestions((prev) =>
      prev.map((q, i) => (i === index ? { ...q, ...data } : q)),
    );
  }, []);

  const addOption = useCallback((questionIndex: number) => {
    setQuestions((prev) =>
      prev.map((q, i) =>
        i === questionIndex ? { ...q, options: [...q.options, ''] } : q,
      ),
    );
  }, []);

  const removeOption = useCallback((questionIndex: number, optionIndex: number) => {
    setQuestions((prev) =>
      prev.map((q, i) =>
        i === questionIndex
          ? { ...q, options: q.options.filter((_, j) => j !== optionIndex) }
          : q,
      ),
    );
  }, []);

  const updateOption = useCallback(
    (questionIndex: number, optionIndex: number, value: string) => {
      setQuestions((prev) =>
        prev.map((q, i) =>
          i === questionIndex
            ? {
                ...q,
                options: q.options.map((opt, j) => (j === optionIndex ? value : opt)),
              }
            : q,
        ),
      );
    },
    [],
  );

  const saveForm = useCallback(async () => {
    const validationErrors = validateFormBuilder(title, questions);
    if (validationErrors.length > 0) {
      setErrors(validationErrors);
      return;
    }
    setErrors([]);

    await createForm({
      title: title.trim(),
      description: description.trim() || undefined,
      questions: questions.map(({ label, type, options, required }) => ({
        label,
        type,
        options: options.length > 0 ? options : undefined,
        required,
      })),
    }).unwrap();

    navigate('/');
  }, [title, description, questions, createForm, navigate]);

  return {
    title,
    description,
    questions,
    errors,
    isSaving,
    setTitle,
    setDescription,
    addQuestion,
    removeQuestion,
    updateQuestion,
    addOption,
    removeOption,
    updateOption,
    saveForm,
  };
}
