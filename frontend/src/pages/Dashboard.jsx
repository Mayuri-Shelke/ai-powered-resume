import { useNavigate } from 'react-router-dom';
import { useResumes, useDeleteResume } from '../hooks/useResume';
import useAuthStore from '../store/authStore';
import { useLogout } from '../hooks/useAuth';

function Dashboard() {
  const navigate = useNavigate();
  const { data: resumes, isLoading } = useResumes();
  const deleteResume = useDeleteResume();
  const user = useAuthStore((state) => state.user);
  const logout = useLogout();

  const handleDelete = async (id) => {
    if (window.confirm('Are you sure you want to delete this resume?')) {
      deleteResume.mutate(id);
    }
  };

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <header className="bg-white shadow">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4 flex justify-between items-center">
          <h1 className="text-2xl font-bold text-gray-900">AI Resume Matcher</h1>
          <div className="flex items-center gap-4">
            <span className="text-sm text-gray-600">Welcome, {user?.name || user?.email}</span>
            <button
              onClick={() => navigate('/upload')}
              className="px-4 py-2 bg-indigo-600 text-white rounded-md hover:bg-indigo-700"
            >
              Upload Resume
            </button>
            <button
              onClick={logout}
              className="px-4 py-2 bg-gray-200 text-gray-700 rounded-md hover:bg-gray-300"
            >
              Logout
            </button>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="mb-6">
          <h2 className="text-xl font-semibold text-gray-800 mb-2">Your Resumes</h2>
          <p className="text-gray-600">Upload and analyze your resumes to get job matches</p>
        </div>

        {isLoading ? (
          <div className="text-center py-12">
            <p className="text-gray-500">Loading resumes...</p>
          </div>
        ) : !resumes || resumes.length === 0 ? (
          <div className="bg-white rounded-lg shadow p-12 text-center">
            <p className="text-gray-500 mb-4">No resumes uploaded yet</p>
            <button
              onClick={() => navigate('/upload')}
              className="px-6 py-3 bg-indigo-600 text-white rounded-md hover:bg-indigo-700"
            >
              Upload Your First Resume
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {resumes.map((resume) => (
              <div key={resume._id} className="bg-white rounded-lg shadow p-6 hover:shadow-lg transition-shadow">
                <div className="flex justify-between items-start mb-4">
                  <div>
                    <h3 className="text-lg font-semibold text-gray-900">
                      Resume #{resume._id.toString().slice(-6)}
                    </h3>
                    <p className="text-sm text-gray-500">
                      {new Date(resume.createdAt).toLocaleDateString()}
                    </p>
                  </div>
                  <button
                    onClick={() => handleDelete(resume._id)}
                    className="text-red-600 hover:text-red-700 text-sm"
                  >
                    Delete
                  </button>
                </div>

                <div className="space-y-2 mb-4">
                  {resume.sections?.skills && resume.sections.skills.length > 0 && (
                    <div>
                      <p className="text-xs text-gray-500 mb-1">Skills</p>
                      <div className="flex flex-wrap gap-1">
                        {resume.sections.skills.slice(0, 5).map((skill, idx) => (
                          <span
                            key={idx}
                            className="px-2 py-1 bg-gray-100 text-gray-700 text-xs rounded"
                          >
                            {skill}
                          </span>
                        ))}
                        {resume.sections.skills.length > 5 && (
                          <span className="text-xs text-gray-500">
                            +{resume.sections.skills.length - 5} more
                          </span>
                        )}
                      </div>
                    </div>
                  )}
                </div>

                <div className="flex gap-2">
                  <button
                    onClick={() => navigate(`/results/${resume._id}`)}
                    className="flex-1 px-4 py-2 bg-indigo-600 text-white text-sm rounded-md hover:bg-indigo-700"
                  >
                    View Analysis
                  </button>
                  <button
                    onClick={() => navigate(`/matches/${resume._id}`)}
                    className="flex-1 px-4 py-2 bg-green-600 text-white text-sm rounded-md hover:bg-green-700"
                  >
                    Find Jobs
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}
      </main>
    </div>
  );
}

export default Dashboard;

