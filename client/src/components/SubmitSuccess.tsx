import { Link } from 'react-router-dom';

export function SubmitSuccess() {
  return (
    <div className="max-w-lg mx-auto text-center py-16">
      <div className="text-5xl mb-4">✓</div>
      <h2 className="text-2xl font-semibold text-gray-800 mb-2">Response Submitted!</h2>
      <p className="text-gray-500 mb-6">Your response has been recorded successfully.</p>
      <Link
        to="/"
        className="inline-block px-6 py-2 bg-indigo-600 text-white rounded-lg hover:bg-indigo-700 transition-colors"
      >
        Back to Forms
      </Link>
    </div>
  );
}
