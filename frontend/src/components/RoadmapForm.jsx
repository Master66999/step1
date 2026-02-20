import { useState } from 'react';

/**
 * RoadmapForm Component
 * Form for generating AI-powered learning roadmaps
 * @param {Object} props
 * @param {Function} props.onSubmit - Callback when form is submitted
 * @param {boolean} props.loading - Loading state
 */
const RoadmapForm = ({ onSubmit, loading }) => {
  const [formData, setFormData] = useState({
    topic: '',
    level: 'Beginner',
    goal: '',
  });
  const [errors, setErrors] = useState({});

  const levelOptions = ['Beginner', 'Intermediate', 'Advanced'];

  /**
   * Validate form fields
   * @returns {boolean} - True if valid
   */
  const validateForm = () => {
    const newErrors = {};

    if (!formData.topic.trim()) {
      newErrors.topic = 'Topic is required';
    } else if (formData.topic.length > 200) {
      newErrors.topic = 'Topic must be less than 200 characters';
    }

    if (!formData.level) {
      newErrors.level = 'Level is required';
    }

    if (!formData.goal.trim()) {
      newErrors.goal = 'Goal is required';
    } else if (formData.goal.length > 500) {
      newErrors.goal = 'Goal must be less than 500 characters';
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  /**
   * Handle form submission
   * @param {Event} e
   */
  const handleSubmit = (e) => {
    e.preventDefault();
    if (validateForm() && !loading) {
      onSubmit(formData);
    }
  };

  /**
   * Handle input changes
   * @param {string} field - Field name
   * @param {string} value - Field value
   */
  const handleChange = (field, value) => {
    setFormData((prev) => ({ ...prev, [field]: value }));
    // Clear error when user starts typing
    if (errors[field]) {
      setErrors((prev) => ({ ...prev, [field]: null }));
    }
  };

  return (
    <div className="bg-white rounded-xl shadow-lg p-6 md:p-8">
      <div className="mb-6">
        <h2 className="text-2xl font-bold text-gray-800 mb-2">
          Generate Your Learning Roadmap
        </h2>
        <p className="text-gray-600">
          Tell us what you want to learn and our AI will create a personalized roadmap for you.
        </p>
      </div>

      <form onSubmit={handleSubmit} className="space-y-6">
        {/* Topic Field */}
        <div>
          <label
            htmlFor="topic"
            className="block text-sm font-semibold text-gray-700 mb-2"
          >
            What do you want to learn? *
          </label>
          <input
            type="text"
            id="topic"
            value={formData.topic}
            onChange={(e) => handleChange('topic', e.target.value)}
            placeholder="e.g., React Development, Machine Learning, Data Science"
            className={`w-full px-4 py-3 rounded-lg border-2 transition-colors duration-200 focus:outline-none focus:ring-2 focus:ring-primary-500 ${
              errors.topic
                ? 'border-red-500 focus:border-red-500'
                : 'border-gray-200 focus:border-primary-500'
            }`}
            disabled={loading}
          />
          {errors.topic && (
            <p className="mt-1 text-sm text-red-600">{errors.topic}</p>
          )}
          <p className="mt-1 text-xs text-gray-500">
            {formData.topic.length}/200 characters
          </p>
        </div>

        {/* Level Field */}
        <div>
          <label
            htmlFor="level"
            className="block text-sm font-semibold text-gray-700 mb-2"
          >
            Current Skill Level *
          </label>
          <select
            id="level"
            value={formData.level}
            onChange={(e) => handleChange('level', e.target.value)}
            className={`w-full px-4 py-3 rounded-lg border-2 transition-colors duration-200 focus:outline-none focus:ring-2 focus:ring-primary-500 ${
              errors.level
                ? 'border-red-500 focus:border-red-500'
                : 'border-gray-200 focus:border-primary-500'
            }`}
            disabled={loading}
          >
            {levelOptions.map((level) => (
              <option key={level} value={level}>
                {level}
              </option>
            ))}
          </select>
          {errors.level && (
            <p className="mt-1 text-sm text-red-600">{errors.level}</p>
          )}
        </div>

        {/* Goal Field */}
        <div>
          <label
            htmlFor="goal"
            className="block text-sm font-semibold text-gray-700 mb-2"
          >
            What is your learning goal? *
          </label>
          <textarea
            id="goal"
            value={formData.goal}
            onChange={(e) => handleChange('goal', e.target.value)}
            placeholder="e.g., I want to build full-stack web applications and get hired as a frontend developer within 6 months."
            rows={4}
            className={`w-full px-4 py-3 rounded-lg border-2 transition-colors duration-200 focus:outline-none focus:ring-2 focus:ring-primary-500 resize-none ${
              errors.goal
                ? 'border-red-500 focus:border-red-500'
                : 'border-gray-200 focus:border-primary-500'
            }`}
            disabled={loading}
          />
          {errors.goal && (
            <p className="mt-1 text-sm text-red-600">{errors.goal}</p>
          )}
          <p className="mt-1 text-xs text-gray-500">
            {formData.goal.length}/500 characters
          </p>
        </div>

        {/* Submit Button */}
        <button
          type="submit"
          disabled={loading}
          className={`w-full py-4 px-6 rounded-lg font-semibold text-white transition-all duration-200 ${
            loading
              ? 'bg-gray-400 cursor-not-allowed'
              : 'bg-primary-600 hover:bg-primary-700 active:bg-primary-800 hover:shadow-lg'
          }`}
        >
          {loading ? (
            <span className="flex items-center justify-center gap-2">
              <svg
                className="animate-spin h-5 w-5 text-white"
                xmlns="http://www.w3.org/2000/svg"
                fill="none"
                viewBox="0 0 24 24"
              >
                <circle
                  className="opacity-25"
                  cx="12"
                  cy="12"
                  r="10"
                  stroke="currentColor"
                  strokeWidth="4"
                />
                <path
                  className="opacity-75"
                  fill="currentColor"
                  d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"
                />
              </svg>
              Generating Your Roadmap...
            </span>
          ) : (
            'Generate Roadmap'
          )}
        </button>
      </form>
    </div>
  );
};

export default RoadmapForm;
