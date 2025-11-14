import { useState } from 'react';
import { Upload, FileText } from 'lucide-react';

type UploadPageProps = {
  onSubmit: (data: {
    questionPaper: File;
    solutionPaper: File;
    grade: string;
    topic: string;
  }) => void;
};

const GRADES = ['Grade 6', 'Grade 7', 'Grade 8', 'Grade 9', 'Grade 10', 'Grade 11', 'Grade 12'];
const TOPICS = ['Integration', 'Differentiation', 'Trigonometry'];

export function UploadPage({ onSubmit }: UploadPageProps) {
  const [questionPaper, setQuestionPaper] = useState<File | null>(null);
  const [solutionPaper, setSolutionPaper] = useState<File | null>(null);
  const [grade, setGrade] = useState('');
  const [topic, setTopic] = useState('');
  const [uploading, setUploading] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    if (!questionPaper || !solutionPaper || !grade || !topic) {
      alert('Please fill in all fields');
      return;
    }

    setUploading(true);
    try {
      await onSubmit({ questionPaper, solutionPaper, grade, topic });
    } finally {
      setUploading(false);
    }
  };

  return (
    <div className="max-w-2xl mx-auto">
      <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-8">
        <h2 className="text-2xl font-bold text-gray-900 mb-6">Upload Assessment Papers</h2>

        <form onSubmit={handleSubmit} className="space-y-6">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Question Paper
            </label>
            <div className="border-2 border-dashed border-gray-300 rounded-lg p-6 hover:border-blue-400 transition-colors">
              <input
                type="file"
                accept=".pdf,.jpg,.jpeg,.png"
                onChange={(e) => setQuestionPaper(e.target.files?.[0] || null)}
                className="hidden"
                id="question-paper"
              />
              <label
                htmlFor="question-paper"
                className="cursor-pointer flex flex-col items-center"
              >
                {questionPaper ? (
                  <div className="flex items-center gap-2 text-green-600">
                    <FileText className="w-5 h-5" />
                    <span className="text-sm font-medium">{questionPaper.name}</span>
                  </div>
                ) : (
                  <>
                    <Upload className="w-8 h-8 text-gray-400 mb-2" />
                    <span className="text-sm text-gray-600">Click to upload question paper</span>
                    <span className="text-xs text-gray-400 mt-1">PDF, JPG, or PNG</span>
                  </>
                )}
              </label>
            </div>
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Solution Paper
            </label>
            <div className="border-2 border-dashed border-gray-300 rounded-lg p-6 hover:border-blue-400 transition-colors">
              <input
                type="file"
                accept=".pdf,.jpg,.jpeg,.png"
                onChange={(e) => setSolutionPaper(e.target.files?.[0] || null)}
                className="hidden"
                id="solution-paper"
              />
              <label
                htmlFor="solution-paper"
                className="cursor-pointer flex flex-col items-center"
              >
                {solutionPaper ? (
                  <div className="flex items-center gap-2 text-green-600">
                    <FileText className="w-5 h-5" />
                    <span className="text-sm font-medium">{solutionPaper.name}</span>
                  </div>
                ) : (
                  <>
                    <Upload className="w-8 h-8 text-gray-400 mb-2" />
                    <span className="text-sm text-gray-600">Click to upload solution paper</span>
                    <span className="text-xs text-gray-400 mt-1">PDF, JPG, or PNG</span>
                  </>
                )}
              </label>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Grade
              </label>
              <select
                value={grade}
                onChange={(e) => setGrade(e.target.value)}
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none"
              >
                <option value="">Select Grade</option>
                {GRADES.map((g) => (
                  <option key={g} value={g}>
                    {g}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Topic
              </label>
              <select
                value={topic}
                onChange={(e) => setTopic(e.target.value)}
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none"
              >
                <option value="">Select Topic</option>
                {TOPICS.map((t) => (
                  <option key={t} value={t}>
                    {t}
                  </option>
                ))}
              </select>
            </div>
          </div>

          <button
            type="submit"
            disabled={uploading || !questionPaper || !solutionPaper || !grade || !topic}
            className="w-full bg-blue-600 text-white font-semibold py-3 px-4 rounded-lg hover:bg-blue-700 disabled:bg-gray-300 disabled:cursor-not-allowed transition-colors duration-200"
          >
            {uploading ? 'Generating Analysis...' : 'Generate Detailed Analysis Report'}
          </button>
        </form>
      </div>
    </div>
  );
}
