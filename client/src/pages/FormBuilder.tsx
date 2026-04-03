import { Link } from 'react-router-dom';
import { useFormBuilder } from '../hooks/useFormBuilder';
import { QuestionEditor } from '../components/QuestionEditor';
import { ErrorMessage } from '../components/ErrorMessage';
import type { QuestionType } from '../store/api/generated';

const QUESTION_TYPE_BUTTONS: { type: QuestionType; label: string }[] = [
  { type: 'TEXT', label: 'Text' },
  { type: 'MULTIPLE_CHOICE', label: 'Multiple Choice' },
  { type: 'CHECKBOX', label: 'Checkbox' },
  { type: 'DATE', label: 'Date' },
];

export function FormBuilder() {
  const {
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
  } = useFormBuilder();

  const titleError = errors.find((e) => e.field === 'title')?.message;
  const questionsError = errors.find((e) => e.field === 'questions')?.message;

  return (
    <div className="min-h-screen bg-gray-50 py-10 px-4">
      <div className="max-w-3xl mx-auto">
        <div className="flex items-center gap-4 mb-8">
          <Link to="/" className="text-indigo-600 hover:text-indigo-800 text-sm font-medium">
            ← Back
          </Link>
          <h1 className="text-3xl font-bold text-gray-900">Create Form</h1>
        </div>

        <div className="bg-white border border-indigo-200 rounded-xl p-6 shadow-sm mb-6">
          <div className="mb-4">
            <input
              type="text"
              placeholder="Form title *"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              className="w-full text-2xl font-semibold border-0 border-b-2 border-gray-200 focus:border-indigo-400 focus:outline-none pb-2 bg-transparent placeholder-gray-300"
            />
            {titleError && <p className="text-red-500 text-xs mt-1">{titleError}</p>}
          </div>
          <input
            type="text"
            placeholder="Form description (optional)"
            value={description}
            onChange={(e) => setDescription(e.target.value)}
            className="w-full text-sm border-0 border-b border-gray-200 focus:border-indigo-400 focus:outline-none pb-1 bg-transparent placeholder-gray-400 text-gray-600"
          />
        </div>

        <div className="space-y-4 mb-6">
          {questions.map((q, i) => (
            <QuestionEditor
              key={q.id}
              question={q}
              index={i}
              onUpdate={(data) => updateQuestion(i, data)}
              onRemove={() => removeQuestion(i)}
              onAddOption={() => addOption(i)}
              onRemoveOption={(j) => removeOption(i, j)}
              onUpdateOption={(j, val) => updateOption(i, j, val)}
            />
          ))}
        </div>

        {questionsError && <ErrorMessage message={questionsError} />}

        <div className="bg-white border border-dashed border-gray-300 rounded-xl p-5 mb-8">
          <p className="text-sm text-gray-500 mb-3 font-medium">Add a question:</p>
          <div className="flex flex-wrap gap-2">
            {QUESTION_TYPE_BUTTONS.map(({ type, label }) => (
              <button
                key={type}
                type="button"
                onClick={() => addQuestion(type)}
                className="px-4 py-1.5 border border-indigo-200 text-indigo-700 text-sm rounded-lg hover:bg-indigo-50 transition-colors font-medium"
              >
                + {label}
              </button>
            ))}
          </div>
        </div>

        {errors.filter((e) => e.field.startsWith('question_')).length > 0 && (
          <div className="mb-4 space-y-1">
            {errors
              .filter((e) => e.field.startsWith('question_'))
              .map((e) => (
                <ErrorMessage key={e.field} message={e.message} />
              ))}
          </div>
        )}

        <div className="flex justify-end gap-3">
          <Link
            to="/"
            className="px-6 py-2.5 border border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50 transition-colors"
          >
            Cancel
          </Link>
          <button
            type="button"
            onClick={saveForm}
            disabled={isSaving}
            className="px-6 py-2.5 bg-indigo-600 text-white rounded-lg hover:bg-indigo-700 disabled:opacity-50 disabled:cursor-not-allowed transition-colors font-medium"
          >
            {isSaving ? 'Saving…' : 'Save Form'}
          </button>
        </div>
      </div>
    </div>
  );
}
