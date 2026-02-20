import { useState } from 'react';

/**
 * RoadmapDisplay Component
 * Displays the generated AI roadmap in a structured format
 * @param {Object} props
 * @param {Object} props.roadmap - The roadmap data object
 */
const RoadmapDisplay = ({ roadmap }) => {
  const [expandedWeeks, setExpandedWeeks] = useState(new Set([1]));

  if (!roadmap || !roadmap.roadmapData) {
    return null;
  }

  const { roadmapData } = roadmap;
  const { title, level, duration, weeks, capstone_project } = roadmapData;

  /**
   * Toggle week expansion
   * @param {number} weekNumber
   */
  const toggleWeek = (weekNumber) => {
    setExpandedWeeks((prev) => {
      const newSet = new Set(prev);
      if (newSet.has(weekNumber)) {
        newSet.delete(weekNumber);
      } else {
        newSet.add(weekNumber);
      }
      return newSet;
    });
  };

  /**
   * Expand all weeks
   */
  const expandAll = () => {
    setExpandedWeeks(new Set(weeks.map((w) => w.week)));
  };

  /**
   * Collapse all weeks
   */
  const collapseAll = () => {
    setExpandedWeeks(new Set());
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="bg-gradient-to-r from-primary-600 to-primary-800 rounded-xl shadow-lg p-6 md:p-8 text-white">
        <div className="flex flex-wrap items-center gap-3 mb-4">
          <span className="px-3 py-1 bg-white/20 rounded-full text-sm font-medium">
            {level}
          </span>
          <span className="px-3 py-1 bg-white/20 rounded-full text-sm font-medium">
            {duration}
          </span>
        </div>
        <h2 className="text-2xl md:text-3xl font-bold mb-2">{title}</h2>
        <p className="text-primary-100">
          Goal: {roadmap.goal}
        </p>
      </div>

      {/* Controls */}
      <div className="flex gap-3">
        <button
          onClick={expandAll}
          className="px-4 py-2 text-sm font-medium text-primary-600 bg-primary-50 rounded-lg hover:bg-primary-100 transition-colors"
        >
          Expand All
        </button>
        <button
          onClick={collapseAll}
          className="px-4 py-2 text-sm font-medium text-gray-600 bg-gray-100 rounded-lg hover:bg-gray-200 transition-colors"
        >
          Collapse All
        </button>
      </div>

      {/* Weeks */}
      <div className="space-y-4">
        {weeks.map((week) => (
          <div
            key={week.week}
            className="bg-white rounded-xl shadow-md overflow-hidden border border-gray-100"
          >
            {/* Week Header */}
            <button
              onClick={() => toggleWeek(week.week)}
              className="w-full px-6 py-4 flex items-center justify-between bg-gray-50 hover:bg-gray-100 transition-colors"
            >
              <div className="flex items-center gap-4">
                <span className="flex items-center justify-center w-10 h-10 bg-primary-600 text-white rounded-full font-bold text-sm">
                  W{week.week}
                </span>
                <div className="text-left">
                  <h3 className="font-semibold text-gray-800">
                    {week.main_topic}
                  </h3>
                  <p className="text-sm text-gray-500">{week.outcome}</p>
                </div>
              </div>
              <svg
                className={`w-5 h-5 text-gray-500 transition-transform duration-200 ${
                  expandedWeeks.has(week.week) ? 'rotate-180' : ''
                }`}
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M19 9l-7 7-7-7"
                />
              </svg>
            </button>

            {/* Week Content */}
            {expandedWeeks.has(week.week) && (
              <div className="px-6 py-4 space-y-4">
                {/* Subtopics */}
                <div>
                  <h4 className="text-sm font-semibold text-gray-700 mb-2 flex items-center gap-2">
                    <svg
                      className="w-4 h-4 text-primary-500"
                      fill="none"
                      stroke="currentColor"
                      viewBox="0 0 24 24"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth={2}
                        d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2"
                      />
                    </svg>
                    Topics to Learn
                  </h4>
                  <ul className="grid grid-cols-1 md:grid-cols-2 gap-2">
                    {week.subtopics.map((subtopic, idx) => (
                      <li
                        key={idx}
                        className="flex items-start gap-2 text-sm text-gray-600"
                      >
                        <span className="w-1.5 h-1.5 bg-primary-400 rounded-full mt-2 flex-shrink-0" />
                        {subtopic}
                      </li>
                    ))}
                  </ul>
                </div>

                {/* DSA Focus */}
                <div className="bg-purple-50 rounded-lg p-4">
                  <h4 className="text-sm font-semibold text-purple-800 mb-3 flex items-center gap-2">
                    <svg
                      className="w-4 h-4"
                      fill="none"
                      stroke="currentColor"
                      viewBox="0 0 24 24"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth={2}
                        d="M19.428 15.428a2 2 0 00-1.022-.547l-2.387-.477a6 6 0 00-3.86.517l-.318.158a6 6 0 01-3.86.517L6.05 15.21a2 2 0 00-1.806.547M8 4h8l-1 1v5.172a2 2 0 00.586 1.414l5 5c1.26 1.26.367 3.414-1.415 3.414H4.828c-1.782 0-2.674-2.154-1.414-3.414l5-5A2 2 0 009 10.172V5L8 4z"
                      />
                    </svg>
                    DSA Focus & Practice Problems
                  </h4>
                  <div className="space-y-3">
                    {week.dsa_focus.map((dsa, idx) => (
                      <div key={idx} className="bg-white rounded-lg p-3">
                        <h5 className="font-medium text-purple-700 text-sm mb-2">
                          {typeof dsa === 'string' ? dsa : dsa.topic}
                        </h5>
                        {dsa.problems && (
                          <ul className="space-y-1">
                            {dsa.problems.map((problem, pidx) => (
                              <li
                                key={pidx}
                                className="text-xs text-gray-600 flex items-center gap-2"
                              >
                                <span className="w-1 h-1 bg-purple-400 rounded-full" />
                                {problem}
                              </li>
                            ))}
                          </ul>
                        )}
                      </div>
                    ))}
                  </div>
                </div>

                {/* Mini Project */}
                <div className="bg-green-50 rounded-lg p-4">
                  <h4 className="text-sm font-semibold text-green-800 mb-3 flex items-center gap-2">
                    <svg
                      className="w-4 h-4"
                      fill="none"
                      stroke="currentColor"
                      viewBox="0 0 24 24"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth={2}
                        d="M10 20l4-16m4 4l4 4-4 4M6 16l-4-4 4-4"
                      />
                    </svg>
                    Mini Project
                  </h4>
                  {typeof week.mini_project === 'string' ? (
                    <p className="text-sm text-green-700">{week.mini_project}</p>
                  ) : (
                    <div className="space-y-2">
                      <h5 className="font-medium text-green-800 text-sm">
                        {week.mini_project.title}
                      </h5>
                      <p className="text-xs text-green-600">
                        {week.mini_project.description}
                      </p>
                      {week.mini_project.features && (
                        <div className="mt-2">
                          <span className="text-xs font-medium text-green-700">Features:</span>
                          <ul className="mt-1 space-y-1">
                            {week.mini_project.features.map((feature, idx) => (
                              <li
                                key={idx}
                                className="text-xs text-gray-600 flex items-center gap-2"
                              >
                                <span className="w-1 h-1 bg-green-400 rounded-full" />
                                {feature}
                              </li>
                            ))}
                          </ul>
                        </div>
                      )}
                      {week.mini_project.technologies && (
                        <div className="flex flex-wrap gap-1 mt-2">
                          {week.mini_project.technologies.map((tech, idx) => (
                            <span
                              key={idx}
                              className="px-2 py-0.5 bg-green-100 text-green-700 text-xs rounded"
                            >
                              {tech}
                            </span>
                          ))}
                        </div>
                      )}
                    </div>
                  )}
                </div>
              </div>
            )}
          </div>
        ))}
      </div>

      {/* Capstone Project */}
      {capstone_project && (
        <div className="bg-gradient-to-br from-amber-50 to-orange-50 rounded-xl shadow-lg p-6 md:p-8 border border-amber-100">
          <div className="flex items-center gap-3 mb-4">
            <span className="px-3 py-1 bg-amber-500 text-white rounded-full text-xs font-bold">
              FINAL PROJECT
            </span>
          </div>
          <h3 className="text-xl font-bold text-gray-800 mb-2">
            {capstone_project.title}
          </h3>
          <p className="text-gray-600 mb-4">{capstone_project.description}</p>

          {capstone_project.architecture && (
            <div className="mb-4 p-4 bg-white rounded-lg">
              <h4 className="text-sm font-semibold text-gray-700 mb-2">
                Architecture
              </h4>
              <p className="text-sm text-gray-600">{capstone_project.architecture}</p>
            </div>
          )}

          <div className="grid md:grid-cols-2 gap-4">
            <div>
              <h4 className="text-sm font-semibold text-gray-700 mb-2">
                Technologies
              </h4>
              <div className="flex flex-wrap gap-2">
                {capstone_project.technologies.map((tech, idx) => (
                  <span
                    key={idx}
                    className="px-3 py-1 bg-white text-amber-700 text-sm rounded-full shadow-sm"
                  >
                    {tech}
                  </span>
                ))}
              </div>
            </div>
            <div>
              <h4 className="text-sm font-semibold text-gray-700 mb-2">
                Key Features
              </h4>
              <ul className="space-y-1">
                {capstone_project.features.map((feature, idx) => (
                  <li
                    key={idx}
                    className="text-sm text-gray-600 flex items-center gap-2"
                  >
                    <svg
                      className="w-4 h-4 text-amber-500"
                      fill="currentColor"
                      viewBox="0 0 20 20"
                    >
                      <path
                        fillRule="evenodd"
                        d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z"
                        clipRule="evenodd"
                      />
                    </svg>
                    {feature}
                  </li>
                ))}
              </ul>
            </div>
          </div>

          {capstone_project.learning_outcomes && (
            <div className="mt-4 pt-4 border-t border-amber-200">
              <h4 className="text-sm font-semibold text-gray-700 mb-2">
                Learning Outcomes
              </h4>
              <ul className="space-y-1">
                {capstone_project.learning_outcomes.map((outcome, idx) => (
                  <li
                    key={idx}
                    className="text-sm text-gray-600 flex items-center gap-2"
                  >
                    <svg
                      className="w-4 h-4 text-green-500"
                      fill="currentColor"
                      viewBox="0 0 20 20"
                    >
                      <path
                        fillRule="evenodd"
                        d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z"
                        clipRule="evenodd"
                      />
                    </svg>
                    {outcome}
                  </li>
                ))}
              </ul>
            </div>
          )}
        </div>
      )}
    </div>
  );
};

export default RoadmapDisplay;
