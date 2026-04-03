import { useGetFormQuery, useGetResponsesQuery } from '../store/api/formsApi';
import type { GetFormQuery, GetResponsesQuery } from '../store/api/generated';

type FormData = NonNullable<GetFormQuery['form']>;
type ResponseData = GetResponsesQuery['responses'][number];

export interface MappedResponse {
  id: string;
  submittedAt: string;
  answers: {
    questionId: string;
    questionLabel: string;
    value: string[];
  }[];
}

interface UseFormResponsesResult {
  form: FormData | null;
  responses: MappedResponse[];
  isLoading: boolean;
  error: string | null;
}

export function useFormResponses(formId: string): UseFormResponsesResult {
  const { data: formData, isLoading: formLoading, error: formError } = useGetFormQuery({ id: formId });
  const { data: responsesData, isLoading: responsesLoading, error: responsesError } = useGetResponsesQuery({ formId });

  const form = formData?.form ?? null;
  const rawResponses: ResponseData[] = responsesData?.responses ?? [];

  const questionMap = new Map(
    (form?.questions ?? []).map((q) => [q.id, q.label]),
  );

  const responses: MappedResponse[] = rawResponses.map((r) => ({
    id: r.id,
    submittedAt: r.submittedAt,
    answers: r.answers.map((a) => ({
      questionId: a.questionId,
      questionLabel: questionMap.get(a.questionId) ?? a.questionId,
      value: a.value,
    })),
  }));

  return {
    form,
    responses,
    isLoading: formLoading || responsesLoading,
    error: formError || responsesError ? 'Failed to load responses.' : null,
  };
}
