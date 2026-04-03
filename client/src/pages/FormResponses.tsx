import { useParams, Link } from 'react-router-dom';
import { useFormResponses } from '../hooks/useFormResponses';
import { LoadingSpinner } from '../components/LoadingSpinner';
import { ErrorMessage } from '../components/ErrorMessage';

export function FormResponses() {
  const { id } = useParams<{ id: string }>();
  const formId = id ?? '';

  const { form, responses, isLoading, error } = useFormResponses(formId);

  if (isLoading) return <LoadingSpinner />;
  if (error) return <div className="p-8"><ErrorMessage message={error} /></div>;
  if (!form) return <div className="p-8"><ErrorMessage message="Form not found." /></div>;

  return (
    <div className="min-h-screen bg-gray-50 py-10 px-4">
      <div className="max-w-3xl mx-auto">
        <div className="flex items-center gap-4 mb-6">
          <Link to="/" className="text-indigo-600 hover:text-indigo-800 text-sm font-medium">
            ← Back to Forms
          </Link>
        </div>

        <div className="bg-white border border-gray-200 rounded-xl px-6 py-5 shadow-sm mb-8">
          <h1 className="text-2xl font-bold text-gray-900">{form.title}</h1>
          {form.description && (
            <p className="text-gray-500 mt-1 text-sm">{form.description}</p>
          )}
          <p className="text-indigo-600 font-semibold mt-3 text-sm">
            {responses.length} {responses.length === 1 ? 'response' : 'responses'}
          </p>
        </div>

        {responses.length === 0 && (
          <div className="text-center py-16 text-gray-400">
            <p className="text-lg">No responses yet.</p>
            <Link
              to={`/forms/${formId}/fill`}
              className="mt-4 inline-block text-indigo-600 hover:text-indigo-800 text-sm font-medium"
            >
              Be the first to fill this form →
            </Link>
          </div>
        )}

        <div className="space-y-6">
          {responses.map((response, i) => (
            <div
              key={response.id}
              className="bg-white border border-gray-200 rounded-xl p-5 shadow-sm"
            >
              <div className="flex justify-between items-center mb-4 pb-3 border-b border-gray-100">
                <span className="font-semibold text-gray-700">Response #{i + 1}</span>
                <span className="text-xs text-gray-400">
                  {new Date(response.submittedAt).toLocaleString()}
                </span>
              </div>
              <div className="space-y-3">
                {response.answers.map((a) => (
                  <div key={a.questionId}>
                    <p className="text-xs font-medium text-gray-500 uppercase tracking-wide mb-0.5">
                      {a.questionLabel}
                    </p>
                    <p className="text-sm text-gray-800">
                      {a.value.length > 0 ? a.value.join(', ') : <span className="text-gray-400 italic">No answer</span>}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
