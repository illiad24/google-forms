import { QuestionTypeSelector } from './QuestionTypeSelector';
import type { LocalQuestion } from '../types';
import type { QuestionType } from '../store/api/generated';

interface QuestionEditorProps {
  question: LocalQuestion;
  index: number;
  onUpdate: (data: Partial<LocalQuestion>) => void;
  onRemove: () => void;
  onAddOption: () => void;
  onRemoveOption: (optionIndex: number) => void;
  onUpdateOption: (optionIndex: number, value: string) => void;
}

export function QuestionEditor({
  question,
  index,
  onUpdate,
  onRemove,
  onAddOption,
  onRemoveOption,
  onUpdateOption,
}: QuestionEditorProps) {
  const showOptions =
    question.type === 'MULTIPLE_CHOICE' || question.type === 'CHECKBOX';

  return (
    <div className="bg-white border border-gray-200 rounded-xl p-5 shadow-sm">
      <div className="flex items-center gap-3 mb-4">
        <span className="text-xs font-medium text-gray-400 uppercase tracking-wide w-6">
          Q{index + 1}
        </span>
        <input
          type="text"
          placeholder="Question label"
          value={question.label}
          onChange={(e) => onUpdate({ label: e.target.value })}
          className="flex-1 border border-gray-300 rounded-md px-3 py-1.5 text-sm focus:outline-none focus:ring-2 focus:ring-indigo-400"
        />
        <QuestionTypeSelector
          value={question.type}
          onChange={(type: QuestionType) =>
            onUpdate({
              type,
              options:
                type === 'MULTIPLE_CHOICE' || type === 'CHECKBOX' ? ['', ''] : [],
            })
          }
        />
        <label className="flex items-center gap-1.5 text-sm text-gray-600 cursor-pointer">
          <input
            type="checkbox"
            checked={question.required}
            onChange={(e) => onUpdate({ required: e.target.checked })}
            className="rounded"
          />
          Required
        </label>
        <button
          type="button"
          onClick={onRemove}
          className="text-red-400 hover:text-red-600 text-lg leading-none transition-colors"
          title="Remove question"
        >
          ✕
        </button>
      </div>

      {showOptions && (
        <div className="ml-9 space-y-2">
          {question.options.map((opt, j) => (
            <div key={j} className="flex items-center gap-2">
              <span className="text-gray-400 text-sm">
                {question.type === 'CHECKBOX' ? '☐' : '○'}
              </span>
              <input
                type="text"
                placeholder={`Option ${j + 1}`}
                value={opt}
                onChange={(e) => onUpdateOption(j, e.target.value)}
                className="flex-1 border border-gray-300 rounded-md px-3 py-1 text-sm focus:outline-none focus:ring-2 focus:ring-indigo-400"
              />
              {question.options.length > 2 && (
                <button
                  type="button"
                  onClick={() => onRemoveOption(j)}
                  className="text-red-400 hover:text-red-600 text-sm transition-colors"
                >
                  ✕
                </button>
              )}
            </div>
          ))}
          <button
            type="button"
            onClick={onAddOption}
            className="text-indigo-600 hover:text-indigo-800 text-sm font-medium transition-colors"
          >
            + Add option
          </button>
        </div>
      )}
    </div>
  );
}
