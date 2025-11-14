import { useState, useEffect } from 'react';
import { LogOut, Plus } from 'lucide-react';
import { useAuth } from '../contexts/AuthContext';
import { AnalysisSession, QuestionAnalysis } from '../types';
import { UploadPage } from './UploadPage';
import { AnalysisView } from './AnalysisView';
import { SessionHistory } from './SessionHistory';

export function Dashboard() {
  const { user, signOut } = useAuth();
  const [sessions, setSessions] = useState<AnalysisSession[]>([]);
  const [currentSessionId, setCurrentSessionId] = useState<string | null>(null);
  const [analyses, setAnalyses] = useState<QuestionAnalysis[]>([]);
  const [view, setView] = useState<'upload' | 'analysis'>('upload');

  useEffect(() => {
    // Load sessions from localStorage
    if (user) {
      const savedSessions = localStorage.getItem(`sessions_${user.id}`);
      if (savedSessions) {
        try {
          setSessions(JSON.parse(savedSessions));
        } catch (error) {
          console.error('Error loading sessions:', error);
        }
      }
    }
  }, [user]);

  useEffect(() => {
    if (currentSessionId) {
      loadAnalyses(currentSessionId);
    }
  }, [currentSessionId]);

  const loadAnalyses = (sessionId: string) => {
    // Load analyses from localStorage
    const savedAnalyses = localStorage.getItem(`analyses_${sessionId}`);
    if (savedAnalyses) {
      try {
        setAnalyses(JSON.parse(savedAnalyses));
      } catch (error) {
        console.error('Error loading analyses:', error);
      }
    }
  };

  const handleUploadSubmit = (data: {
    questionPaper: File;
    solutionPaper: File;
    grade: string;
    topic: string;
  }) => {
    // Skip database operations and directly navigate to analysis view with mock data
    const mockSessionId = 'mock-' + Math.random().toString(36).substr(2, 9);
    
    const sampleAnalyses: QuestionAnalysis[] = [
      {
        id: 'analysis-1',
        session_id: mockSessionId,
        question_number: 1,
        student_answer: 'The derivative of x² is 2x using the power rule.',
        ai_analysis: 'Correct approach and final answer. The student correctly identified the power rule and applied it accurately. Shows strong understanding of basic differentiation.',
        complete_answer: 'Using the power rule: d/dx(xⁿ) = nxⁿ⁻¹\nFor x²: d/dx(x²) = 2x¹ = 2x\nThe student\'s answer is correct.',
        created_at: new Date().toISOString(),
      },
      {
        id: 'analysis-2',
        session_id: mockSessionId,
        question_number: 2,
        student_answer: '∫ 2x dx = x² + C',
        ai_analysis: 'Correct answer. The student properly applied the power rule for integration and included the constant of integration C. Excellent work.',
        complete_answer: '∫ 2x dx = 2∫ x dx = 2(x²/2) + C = x² + C\nThe student\'s answer is correct and shows proper integration technique.',
        created_at: new Date().toISOString(),
      },
      {
        id: 'analysis-3',
        session_id: mockSessionId,
        question_number: 3,
        student_answer: 'sin²θ + cos²θ = 1',
        ai_analysis: 'Perfect! This is the fundamental Pythagorean identity in trigonometry. The student demonstrates clear understanding of basic trigonometric identities.',
        complete_answer: 'The Pythagorean identity: sin²θ + cos²θ = 1\nThis is derived from the unit circle where x² + y² = 1, and x = cosθ, y = sinθ.\nThe student\'s answer is completely correct.',
        created_at: new Date().toISOString(),
      },
      {
        id: 'analysis-4',
        session_id: mockSessionId,
        question_number: 4,
        student_answer: 'd/dx(sin x) = cos x',
        ai_analysis: 'Correct! The student accurately stated the derivative of sine function. This is one of the fundamental derivatives in calculus.',
        complete_answer: 'The derivative of sin x with respect to x is cos x.\nThis can be proven using the limit definition of derivative.\nThe student\'s answer is correct.',
        created_at: new Date().toISOString(),
      },
      {
        id: 'analysis-5',
        session_id: mockSessionId,
        question_number: 5,
        student_answer: '∫ cos x dx = sin x',
        ai_analysis: 'Almost correct, but missing the constant of integration. While the antiderivative is correctly identified, every indefinite integral should include "+ C".',
        complete_answer: '∫ cos x dx = sin x + C\nThe student correctly identified sin x as the antiderivative of cos x, but should include the constant of integration C.',
        created_at: new Date().toISOString(),
      },
    ];

    // Create a mock session for the currentSession
    const mockSession: AnalysisSession = {
      id: mockSessionId,
      user_id: user?.id || 'mock-user',
      grade: data.grade,
      topic: data.topic,
      question_paper_url: null,
      solution_paper_url: null,
      created_at: new Date().toISOString(),
      updated_at: new Date().toISOString(),
    };

    setAnalyses(sampleAnalyses);
    setCurrentSessionId(mockSessionId);
    
    // Store mock session and analyses in localStorage
    const updatedSessions = [...sessions, mockSession];
    setSessions(updatedSessions);
    
    if (user) {
      localStorage.setItem(`sessions_${user.id}`, JSON.stringify(updatedSessions));
      localStorage.setItem(`analyses_${mockSessionId}`, JSON.stringify(sampleAnalyses));
    }
    
    setView('analysis');
  };

  const handleSelectSession = (sessionId: string) => {
    setCurrentSessionId(sessionId);
    setView('analysis');
  };

  const handleNewSession = () => {
    setCurrentSessionId(null);
    setAnalyses([]);
    setView('upload');
  };

  const currentSession = sessions.find((s) => s.id === currentSessionId);

  return (
    <div className="min-h-screen bg-gray-50">
      <header className="bg-white border-b border-gray-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
          <div className="flex items-center justify-between">
            <h1 className="text-2xl font-bold text-gray-900">CAS Classes AI Studio</h1>
            <div className="flex items-center gap-4">
              <span className="text-sm text-gray-600">{user?.email}</span>
              <button
                onClick={signOut}
                className="flex items-center gap-2 px-4 py-2 text-gray-700 hover:text-gray-900 hover:bg-gray-100 rounded-lg transition-colors"
              >
                <LogOut className="w-4 h-4" />
                Sign Out
              </button>
            </div>
          </div>
        </div>
      </header>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="flex gap-6">
          <aside className="w-64 flex-shrink-0">
            <button
              onClick={handleNewSession}
              className="w-full mb-4 bg-blue-600 text-white font-semibold py-3 px-4 rounded-lg hover:bg-blue-700 transition-colors flex items-center justify-center gap-2"
            >
              <Plus className="w-5 h-5" />
              New Analysis
            </button>
            <SessionHistory
              sessions={sessions}
              currentSessionId={currentSessionId}
              onSelectSession={handleSelectSession}
            />
          </aside>

          <main className="flex-1">
            {view === 'upload' && <UploadPage onSubmit={handleUploadSubmit} />}
            {view === 'analysis' && currentSession && analyses.length > 0 && (
              <AnalysisView
                analyses={analyses}
                sessionInfo={{
                  grade: currentSession.grade,
                  topic: currentSession.topic,
                  createdAt: currentSession.created_at,
                }}
              />
            )}
            {view === 'analysis' && (!currentSession || analyses.length === 0) && (
              <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-8 text-center">
                <p className="text-gray-500">Loading analysis...</p>
              </div>
            )}
          </main>
        </div>
      </div>
    </div>
  );
}
