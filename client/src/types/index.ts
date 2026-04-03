export type { QuestionType, QuestionInput, AnswerInput } from '../store/api/generated';

export interface LocalQuestion {
  id: string;
  label: string;
  type: import('../store/api/generated').QuestionType;
  options: string[];
  required: boolean;
}

export interface FormBuilderState {
  title: string;
  description: string;
  questions: LocalQuestion[];
}

export interface ValidationError {
  field: string;
  message: string;
}
