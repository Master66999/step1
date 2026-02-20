import { useState } from 'react';
import RoadmapForm from './components/RoadmapForm';
import RoadmapDisplay from './components/RoadmapDisplay';
import ErrorMessage from './components/ErrorMessage';
import { roadmapApi } from './services/api';

/**
 * Main App Component
 * AI-Powered Learning Roadmap Generator
 */
function App() {
  const [roadmap, setRoadmap] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  /**
   * Handle form submission to generate roadmap
   * @param {Object} formData - Form data containing topic, level, and goal
   */
  const handleGenerateRoadmap = async (formData) => {
    setLoading(true);
    setError(null);
    setRoadmap(null);

    try {
      const response = await roadmapApi.generate(formData);
      if (response.success) {
        setRoadmap(response.data);
      }
    } catch (err) {
      console.error('Failed to generate roadmap:', err);
      setError(err.message || 'Failed to generate roadmap. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  /**
   * Reset the form to generate a new roadmap
   */
  const handleReset = () => {
    setRoadmap(null);
    setError(null);
  };

  return (
    <div className="min-h-screen bg-slate-50">
      {/* Header */}
      <header className="bg-white shadow-sm border-b border-gray-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 bg-gradient-to-br from-primary-500 to-primary-700 rounded-xl flex items-center justify-center">
                <svg
                  className="w-6 h-6 text-white"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M9 20l-5.447-2.724A1 1 0 013 16.382V5.618a1 1 0 011.447-.894L9 7m0 13l6-3m-6 3V7m6 10l4.553 2.276A1 1 0 0021 18.382V7.618a1 1 0 00-.553-.894L15 7m0 13V7m0 0L9.553 4.553A1 1 0 009 4.118v.002"
                  />
                </svg>
              </div>
              <div>
                <h1 className="text-xl font-bold text-gray-900">
                  AI Roadmap Generator
                </h1>
                <p className="text-sm text-gray-500">
                  Personalized learning paths powered by AI
                </p>
              </div>
            </div>
            {roadmap && (
              <button
                onClick={handleReset}
                className="px-4 py-2 text-sm font-medium text-primary-600 bg-primary-50 rounded-lg hover:bg-primary-100 transition-colors"
              >
                Generate New
              </button>
            )}
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="grid lg:grid-cols-12 gap-8">
          {/* Left Column - Form */}
          <div className={`${roadmap ? 'lg:col-span-4' : 'lg:col-span-8 lg:col-start-3'}`}>
            <RoadmapForm onSubmit={handleGenerateRoadmap} loading={loading} />
          </div>

          {/* Right Column - Results */}
          {(roadmap || error) && (
            <div className="lg:col-span-8">
              {error ? (
                <ErrorMessage
                  message={error}
                  onRetry={() => setError(null)}
                />
              ) : (
                <RoadmapDisplay roadmap={roadmap} />
              )}
            </div>
          )}
        </div>
      </main>

      {/* Footer */}
      <footer className="bg-white border-t border-gray-200 mt-auto">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
          <p className="text-center text-sm text-gray-500">
            AI-Powered Learning Roadmap Generator © {new Date().getFullYear()}
          </p>
        </div>
      </footer>
    </div>
  );
}

export default App;
