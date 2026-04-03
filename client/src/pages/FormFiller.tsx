import { useParams, Link } from 'react-router-dom';
import { useFormFiller } from '../hooks/useFormFiller';
import { QuestionField } from '../components/QuestionField';
import { LoadingSpinner } from '../components/LoadingSpinner';
import { ErrorMessage } from '../components/ErrorMessage';
import { SubmitSuccess } from '../components/SubmitSuccess';

export function FormFiller() {
  const { id } = useParams<{ id: string }>();
  const formId = id ?? '';

  const {
    form,
    answers,
    isLoading,
    isSubmitting,
    isSubmitted,
    loadError,
    submitError,
    validationErrors,
    updateAnswer,
    submitForm,
  } = useFormFiller(formId);

  if (isLoading) return <LoadingSpinner />;
  if (loadError) return <div className="p-8"><ErrorMessage message={loadError} /></div>;
  if (!form) return <div className="p-8"><ErrorMessage message="Form not found." /></div>;
  if (isSubmitted) return <SubmitSuccess />;

  return (
    <div className="min-h-screen bg-gray-50 py-10 px-4">
      <div className="max-w-2xl mx-auto">
        <Link to="/" className="text-indigo-600 hover:text-indigo-800 text-sm font-medium mb-6 inline-block">
          ← Back to Forms
        </Link>

        <div className="bg-indigo-600 rounded-xl px-6 py-5 mb-6 text-white">
          <h1 className="text-2xl font-bold">{form.title}</h1>
          {form.description && <p className="mt-1 text-indigo-100 text-sm">{form.description}</p>}
        </div>

        <div className="space-y-4 mb-6">
          {form.questions.map((q) => {
            const err = validationErrors.find((e) => e.field === q.id)?.message;
            return (
              <QuestionField
                key={q.id}
                question={q}
                value={answers[q.id]}
                onChange={(val) => updateAnswer(q.id, val)}
                error={err}
              />
            );
          })}
        </div>

        {submitError && <div className="mb-4"><ErrorMessage message={submitError} /></div>}

        <button
          type="button"
          onClick={submitForm}
          disabled={isSubmitting}
          className="w-full py-3 bg-indigo-600 text-white font-semibold rounded-xl hover:bg-indigo-700 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
        >
          {isSubmitting ? 'Submitting…' : 'Submit'}
        </button>
      </div>
    </div>
  );
}
