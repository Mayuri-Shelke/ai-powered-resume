import { useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { useJobMatches } from '../hooks/useResume';
import JobCard from '../components/Jobs/JobCard';
import JobFilters from '../components/Jobs/JobFilters';
import useAuthStore from '../store/authStore';

function JobMatches() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [filters, setFilters] = useState({ minScore: 60 });
  const { data, isLoading, error } = useJobMatches(id, filters);
  const isAuthenticated = useAuthStore((state) => state.isAuthenticated);

  if (!isAuthenticated) {
    navigate('/login');
    return null;
  }

  const handleFilterChange = (newFilters) => {
    setFilters(newFilters);
  };

  return (
    <div className="min-h-screen bg-gray-50 py-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="mb-6 flex justify-between items-center">
          <h1 className="text-3xl font-bold text-gray-900">Matching Jobs</h1>
          <button
            onClick={() => navigate('/dashboard')}
            className="px-4 py-2 bg-gray-200 text-gray-700 rounded-md hover:bg-gray-300"
          >
            Back to Dashboard
          </button>
        </div>

        {/* Filters */}
        <JobFilters onFilterChange={handleFilterChange} initialFilters={filters} />

        {/* Results */}
        {isLoading ? (
          <div className="text-center py-12">
            <p className="text-gray-500">Loading matching jobs...</p>
          </div>
        ) : error ? (
          <div className="bg-red-50 border border-red-200 rounded-lg p-4">
            <p className="text-red-800">
              {error?.response?.data?.error || 'Error loading jobs. Please try again.'}
            </p>
          </div>
        ) : !data || !data.jobs || data.jobs.length === 0 ? (
          <div className="bg-white rounded-lg shadow p-12 text-center">
            <p className="text-gray-500 mb-4">No matching jobs found with current filters</p>
            <p className="text-sm text-gray-400">Try adjusting your filters or upload a resume first</p>
          </div>
        ) : (
          <div className="space-y-4">
            <div className="text-sm text-gray-600 mb-4">
              Found {data.jobs.length} matching job{data.jobs.length !== 1 ? 's' : ''}
            </div>
            {data.jobs.map((job) => (
              <JobCard key={job._id || job.sourceUrl} job={job} />
            ))}
          </div>
        )}
      </div>
    </div>
  );
}

export default JobMatches;



