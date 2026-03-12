import { Link } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

const Dashboard = () => {
  const { userProfile, logout } = useAuth();

  return (
    <div className="min-h-screen bg-gray-50">
      <header className="bg-white shadow">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center py-6">
            <div className="flex items-center">
              <h1 className="text-3xl font-bold text-gray-900">Quiz Portal</h1>
            </div>

            <div className="flex items-center space-x-4">
              <span className="text-gray-700">
                Welcome, {userProfile?.name}
              </span>

              <button
                onClick={logout}
                className="bg-red-600 hover:bg-red-700 text-white px-4 py-2 rounded-md text-sm font-medium"
              >
                Logout
              </button>
            </div>

          </div>
        </div>
      </header>

      <main className="max-w-7xl mx-auto py-6 sm:px-6 lg:px-8">
        <div className="px-4 py-6 sm:px-0">

          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">

            {/* Quiz Card */}
            <Link
              to="/quizzes"
              className="bg-white overflow-hidden shadow rounded-lg hover:shadow-md transition-shadow"
            >
              <div className="p-5">
                <div className="flex items-center">

                  <div className="flex-shrink-0">
                    <div className="w-8 h-8 bg-blue-500 rounded-md flex items-center justify-center">
                      <span className="text-white font-bold">Q</span>
                    </div>
                  </div>

                  <div className="ml-5 w-0 flex-1">
                    <dl>
                      <dt className="text-sm font-medium text-gray-500">
                        Take Quiz
                      </dt>
                      <dd className="text-lg font-medium text-gray-900">
                        Attempt available quizzes
                      </dd>
                    </dl>
                  </div>

                </div>
              </div>
            </Link>

            {/* Results Card */}
            <Link
              to="/results"
              className="bg-white overflow-hidden shadow rounded-lg hover:shadow-md transition-shadow"
            >
              <div className="p-5">
                <div className="flex items-center">

                  <div className="flex-shrink-0">
                    <div className="w-8 h-8 bg-green-500 rounded-md flex items-center justify-center">
                      <span className="text-white font-bold">R</span>
                    </div>
                  </div>

                  <div className="ml-5 w-0 flex-1">
                    <dl>
                      <dt className="text-sm font-medium text-gray-500">
                        View Results
                      </dt>
                      <dd className="text-lg font-medium text-gray-900">
                        Check your quiz history
                      </dd>
                    </dl>
                  </div>

                </div>
              </div>
            </Link>

            {/* Admin Card */}
            {userProfile?.email === 'admin@example.com' && (
              <Link
                to="/admin"
                className="bg-white overflow-hidden shadow rounded-lg hover:shadow-md transition-shadow"
              >
                <div className="p-5">
                  <div className="flex items-center">

                    <div className="flex-shrink-0">
                      <div className="w-8 h-8 bg-purple-500 rounded-md flex items-center justify-center">
                        <span className="text-white font-bold">A</span>
                      </div>
                    </div>

                    <div className="ml-5 w-0 flex-1">
                      <dl>
                        <dt className="text-sm font-medium text-gray-500">
                          Admin Panel
                        </dt>
                        <dd className="text-lg font-medium text-gray-900">
                          Manage quizzes
                        </dd>
                      </dl>
                    </div>

                  </div>
                </div>
              </Link>
            )}

          </div>

        </div>
      </main>
    </div>
  );
};

export default Dashboard;