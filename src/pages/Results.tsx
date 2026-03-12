import { useEffect, useState } from 'react';
import { collection, query, where, getDocs, orderBy, getDoc, doc } from 'firebase/firestore';
import { DB } from '../firebase/config';
import { Link } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

interface Attempt {
  id: string;
  quizId: string;
  userId: string;
  answers: number[];
  score: number;
  submittedAt: Date;
}

interface Quiz {
  id: string;
  title: string;
  questions: { correctAnswerIndex: number }[];
}

const Results = () => {
  const { user } = useAuth();
  const [attempts, setAttempts] = useState<(Attempt & { quiz?: Quiz })[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchResults = async () => {
      if (!user) return;

      try {
        const q = query(
          collection(DB, 'attempts'),
          where('userId', '==', user.uid),
          orderBy('submittedAt', 'desc')
        );
        const querySnapshot = await getDocs(q);
        const attemptsData = querySnapshot.docs.map(doc => ({
          id: doc.id,
          ...doc.data(),
          submittedAt: doc.data().submittedAt.toDate(),
        })) as Attempt[];

        // Fetch quiz details for each attempt
        const attemptsWithQuizzes = await Promise.all(
          attemptsData.map(async (attempt) => {
            const quizDoc = await getDoc(doc(DB, 'quizzes', attempt.quizId));
            if (quizDoc.exists()) {
              const quiz = { id: quizDoc.id, ...quizDoc.data() } as Quiz;
              return { ...attempt, quiz };
            }
            return attempt;
          })
        );

        setAttempts(attemptsWithQuizzes);
      } catch (error) {
        console.error('Error fetching results:', error);
      } finally {
        setLoading(false);
      }
    };

    fetchResults();
  }, [user]);

  if (loading) {
    return <div className="flex justify-center items-center h-screen">Loading results...</div>;
  }

  return (
    <div className="min-h-screen bg-gray-50">
      <header className="bg-white shadow">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center py-6">
            <h1 className="text-3xl font-bold text-gray-900">Your Quiz Results</h1>
            <Link
              to="/"
              className="bg-gray-600 hover:bg-gray-700 text-white px-4 py-2 rounded-md text-sm font-medium"
            >
              Back to Dashboard
            </Link>
          </div>
        </div>
      </header>

      <main className="max-w-7xl mx-auto py-6 sm:px-6 lg:px-8">
        <div className="px-4 py-6 sm:px-0">
          {attempts.length === 0 ? (
            <div className="text-center py-12">
              <p className="text-gray-500 text-lg">No quiz attempts yet.</p>
              <Link
                to="/quizzes"
                className="mt-4 inline-flex items-center px-4 py-2 border border-transparent text-sm font-medium rounded-md text-white bg-blue-600 hover:bg-blue-700"
              >
                Take a Quiz
              </Link>
            </div>
          ) : (
            <div className="space-y-6">
              {attempts.map((attempt) => (
                <div key={attempt.id} className="bg-white shadow rounded-lg">
                  <div className="px-6 py-4 border-b border-gray-200">
                    <div className="flex justify-between items-center">
                      <h3 className="text-lg font-medium text-gray-900">
                        {attempt.quiz?.title || 'Unknown Quiz'}
                      </h3>
                      <span className="text-sm text-gray-500">
                        {attempt.submittedAt.toLocaleDateString()}
                      </span>
                    </div>
                  </div>

                  <div className="px-6 py-4">
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                      <div className="text-center">
                        <div className="text-2xl font-bold text-blue-600">
                          {attempt.score}
                        </div>
                        <div className="text-sm text-gray-500">Correct Answers</div>
                      </div>
                      <div className="text-center">
                        <div className="text-2xl font-bold text-gray-600">
                          {attempt.quiz?.questions.length || 0}
                        </div>
                        <div className="text-sm text-gray-500">Total Questions</div>
                      </div>
                      <div className="text-center">
                        <div className="text-2xl font-bold text-green-600">
                          {attempt.quiz
                            ? Math.round((attempt.score / attempt.quiz.questions.length) * 100)
                            : 0}%
                        </div>
                        <div className="text-sm text-gray-500">Score</div>
                      </div>
                    </div>

                    {attempt.quiz && (
                      <div className="mt-6">
                        <h4 className="text-md font-medium text-gray-900 mb-4">Answer Review</h4>
                        <div className="space-y-3">
                          {attempt.quiz.questions.map((question, index) => (
                            <div key={index} className="flex items-center justify-between p-3 bg-gray-50 rounded-md">
                              <span className="text-sm font-medium">
                                Question {index + 1}
                              </span>
                              <div className="flex items-center space-x-2">
                                <span className={`text-sm ${
                                  attempt.answers[index] === question.correctAnswerIndex
                                    ? 'text-green-600'
                                    : 'text-red-600'
                                }`}>
                                  Your answer: {String.fromCharCode(65 + attempt.answers[index])}
                                </span>
                                <span className="text-sm text-gray-500">
                                  Correct: {String.fromCharCode(65 + question.correctAnswerIndex)}
                                </span>
                              </div>
                            </div>
                          ))}
                        </div>
                      </div>
                    )}
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </main>
    </div>
  );
};

export default Results;