import { Clock, FileText } from 'lucide-react';
import { AnalysisSession } from '../types';

type SessionHistoryProps = {
  sessions: AnalysisSession[];
  currentSessionId: string | null;
  onSelectSession: (sessionId: string) => void;
};

export function SessionHistory({ sessions, currentSessionId, onSelectSession }: SessionHistoryProps) {
  return (
    <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-4 h-full">
      <h3 className="text-lg font-semibold text-gray-900 mb-4">Session History</h3>

      <div className="space-y-2">
        {sessions.map((session) => (
          <button
            key={session.id}
            onClick={() => onSelectSession(session.id)}
            className={`w-full text-left p-3 rounded-lg transition-colors ${
              currentSessionId === session.id
                ? 'bg-blue-50 border-2 border-blue-500'
                : 'bg-gray-50 border-2 border-transparent hover:bg-gray-100'
            }`}
          >
            <div className="flex items-start gap-2">
              <FileText className="w-4 h-4 text-gray-600 mt-0.5 flex-shrink-0" />
              <div className="flex-1 min-w-0">
                <p className="text-sm font-medium text-gray-900 truncate">
                  {session.topic}
                </p>
                <p className="text-xs text-gray-600 mt-1">{session.grade}</p>
                <div className="flex items-center gap-1 mt-1">
                  <Clock className="w-3 h-3 text-gray-400" />
                  <p className="text-xs text-gray-500">
                    {new Date(session.created_at).toLocaleDateString()}
                  </p>
                </div>
              </div>
            </div>
          </button>
        ))}

        {sessions.length === 0 && (
          <p className="text-sm text-gray-500 text-center py-8">
            No sessions yet
          </p>
        )}
      </div>
    </div>
  );
}
