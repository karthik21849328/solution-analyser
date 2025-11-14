import { useState } from 'react';
import { ChevronDown, ChevronUp } from 'lucide-react';
import { QuestionAnalysis } from '../types';

type AnalysisViewProps = {
  analyses: QuestionAnalysis[];
  sessionInfo: {
    grade: string;
    topic: string;
    createdAt: string;
  };
};

export function AnalysisView({ analyses, sessionInfo }: AnalysisViewProps) {
  const [expandedQuestion, setExpandedQuestion] = useState<number | null>(null);

  const toggleQuestion = (questionNumber: number) => {
    setExpandedQuestion(expandedQuestion === questionNumber ? null : questionNumber);
  };

  return (
    <div className="max-w-4xl mx-auto">
      <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6 mb-6">
        <h2 className="text-2xl font-bold text-gray-900 mb-4">Analysis Report</h2>
        <div className="flex gap-6 text-sm">
          <div>
            <span className="text-gray-600">Grade: </span>
            <span className="font-medium text-gray-900">{sessionInfo.grade}</span>
          </div>
          <div>
            <span className="text-gray-600">Topic: </span>
            <span className="font-medium text-gray-900">{sessionInfo.topic}</span>
          </div>
          <div>
            <span className="text-gray-600">Date: </span>
            <span className="font-medium text-gray-900">
              {new Date(sessionInfo.createdAt).toLocaleDateString()}
            </span>
          </div>
        </div>
      </div>

      <div className="space-y-3">
        {analyses.map((analysis) => (
          <div
            key={analysis.id}
            className="bg-white rounded-lg shadow-sm border border-gray-200 overflow-hidden"
          >
            <button
              onClick={() => toggleQuestion(analysis.question_number)}
              className="w-full px-6 py-4 flex items-center justify-between hover:bg-gray-50 transition-colors"
            >
              <span className="font-semibold text-gray-900">
                Question {analysis.question_number}
              </span>
              {expandedQuestion === analysis.question_number ? (
                <ChevronUp className="w-5 h-5 text-gray-500" />
              ) : (
                <ChevronDown className="w-5 h-5 text-gray-500" />
              )}
            </button>

            {expandedQuestion === analysis.question_number && (
              <div className="px-6 pb-6 space-y-6 border-t border-gray-200 pt-6">
                <div>
                  <h3 className="text-sm font-semibold text-gray-700 mb-2 uppercase tracking-wide">
                    Student Answer
                  </h3>
                  <div className="bg-blue-50 rounded-lg p-4">
                    <p className="text-gray-800 whitespace-pre-wrap">
                      {analysis.student_answer || 'No answer provided'}
                    </p>
                  </div>
                </div>

                <div>
                  <h3 className="text-sm font-semibold text-gray-700 mb-2 uppercase tracking-wide">
                    AI Analysis
                  </h3>
                  <div className="bg-purple-50 rounded-lg p-4">
                    <p className="text-gray-800 whitespace-pre-wrap">
                      {analysis.ai_analysis || 'Analysis not available'}
                    </p>
                  </div>
                </div>

                <div>
                  <h3 className="text-sm font-semibold text-gray-700 mb-2 uppercase tracking-wide">
                    Complete Answer
                  </h3>
                  <div className="bg-green-50 rounded-lg p-4">
                    <p className="text-gray-800 whitespace-pre-wrap">
                      {analysis.complete_answer || 'Complete answer not available'}
                    </p>
                  </div>
                </div>
              </div>
            )}
          </div>
        ))}

        {analyses.length === 0 && (
          <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-8 text-center">
            <p className="text-gray-500">No analysis data available</p>
          </div>
        )}
      </div>
    </div>
  );
}
