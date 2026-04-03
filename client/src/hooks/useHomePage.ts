import { useGetFormsQuery } from '../store/api/formsApi';
import type { GetFormsQuery } from '../store/api/generated';

type FormSummary = GetFormsQuery['forms'][number];

interface UseHomePageResult {
  forms: FormSummary[];
  isLoading: boolean;
  error: string | null;
}

export function useHomePage(): UseHomePageResult {
  const { data, isLoading, error } = useGetFormsQuery();

  return {
    forms: data?.forms ?? [],
    isLoading,
    error: error ? 'Failed to load forms. Please try again.' : null,
  };
}
