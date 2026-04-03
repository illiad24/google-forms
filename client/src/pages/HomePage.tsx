import { Link } from 'react-router-dom';
import { useHomePage } from '../hooks/useHomePage';
import { LoadingSpinner } from '../components/LoadingSpinner';
import { ErrorMessage } from '../components/ErrorMessage';

export function HomePage() {
    const { forms, isLoading, error } = useHomePage();
    console.log(forms)

    return (
        <div className="min-h-screen bg-gray-50 py-10 px-4">
            <div className="max-w-3xl mx-auto">
                <div className="flex items-center justify-between mb-8">
                    <h1 className="text-3xl font-bold text-gray-900">My Forms</h1>
                    <Link
                        to="/forms/new"
                        className="px-5 py-2 bg-indigo-600 text-white rounded-lg hover:bg-indigo-700 transition-colors font-medium"
                    >
                        + Create New Form
                    </Link>
                </div>

                {isLoading && <LoadingSpinner />}
                {error && <ErrorMessage message={error} />}

                {!isLoading && !error && forms.length === 0 && (
                    <div className="text-center py-16 text-gray-400">
                        <p className="text-lg">No forms yet.</p>
                        <p className="text-sm mt-1">Create one to get started!</p>
                    </div>
                )}

                {!isLoading && !error && forms.length > 0 && (
                    <div className="space-y-4">
                        {forms.map((form) => (
                            <div
                                key={form.id}
                                className="bg-white border border-gray-200 rounded-xl p-5 shadow-sm hover:shadow-md transition-shadow"
                            >
                                <div className="flex items-start justify-between gap-4">
                                    <div className="flex-1 min-w-0">
                                        <h2 className="text-lg font-semibold text-gray-900 truncate">
                                            {form.title}
                                        </h2>
                                        {form.description && (
                                            <p className="text-sm text-gray-500 mt-0.5 line-clamp-2">
                                                {form.description}
                                            </p>
                                        )}
                                        <p className="text-xs text-gray-400 mt-1">
                                            Created {new Date(form.createdAt).toLocaleDateString()}
                                        </p>
                                    </div>
                                    <div className="flex gap-2 flex-shrink-0">
                                        <Link
                                            to={`/forms/${form.id}/fill`}
                                            className="px-4 py-1.5 bg-indigo-600 text-white text-sm rounded-lg hover:bg-indigo-700 transition-colors"
                                        >
                                            Fill Form
                                        </Link>
                                        <Link
                                            to={`/forms/${form.id}/responses`}
                                            className="px-4 py-1.5 border border-gray-300 text-gray-700 text-sm rounded-lg hover:bg-gray-50 transition-colors"
                                        >
                                            Responses
                                        </Link>
                                    </div>
                                </div>
                            </div>
                        ))}
                    </div>
                )}
            </div>
        </div>
    );
}
