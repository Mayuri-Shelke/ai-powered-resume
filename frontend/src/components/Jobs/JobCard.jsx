function JobCard({ job }) {
  const getScoreColor = (score) => {
    if (score >= 80) return 'bg-green-100 text-green-800';
    if (score >= 60) return 'bg-yellow-100 text-yellow-800';
    return 'bg-red-100 text-red-800';
  };

  return (
    <div className="bg-white rounded-lg shadow-md hover:shadow-lg transition-shadow p-6 border-l-4 border-indigo-500">
      <div className="flex justify-between items-start mb-3">
        <div className="flex-1">
          <h3 className="text-xl font-semibold text-gray-900 mb-1">{job.title}</h3>
          <p className="text-lg text-gray-700 mb-2">{job.company}</p>
          <div className="flex flex-wrap gap-2 text-sm text-gray-600">
            {job.location && (
              <span className="flex items-center">
                📍 {job.location}
              </span>
            )}
            {job.remote && (
              <span className="flex items-center bg-blue-100 text-blue-800 px-2 py-1 rounded">
                Remote
              </span>
            )}
            {job.salaryRange && (
              <span className="flex items-center">
                💰 {job.salaryRange.currency || '$'} {job.salaryRange.min?.toLocaleString()} - {job.salaryRange.max?.toLocaleString()}
              </span>
            )}
          </div>
        </div>
        {job.similarity !== undefined && (
          <div className={`px-3 py-1 rounded-full text-sm font-bold ${getScoreColor(job.similarity)}`}>
            {job.similarity}% Match
          </div>
        )}
      </div>

      {job.skills && job.skills.length > 0 && (
        <div className="mb-3">
          <div className="flex flex-wrap gap-1">
            {job.skills.slice(0, 5).map((skill, index) => (
              <span
                key={index}
                className="inline-flex items-center px-2 py-1 rounded text-xs font-medium bg-gray-100 text-gray-700"
              >
                {skill}
              </span>
            ))}
            {job.skills.length > 5 && (
              <span className="text-xs text-gray-500">+{job.skills.length - 5} more</span>
            )}
          </div>
        </div>
      )}

      <div className="flex justify-between items-center mt-4 pt-4 border-t border-gray-200">
        <span className="text-xs text-gray-500 capitalize">Source: {job.source}</span>
        {job.sourceUrl && (
          <a
            href={job.sourceUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center px-3 py-2 bg-indigo-600 text-white text-sm font-medium rounded-md hover:bg-indigo-700 transition-colors"
          >
            View Job
            <svg className="ml-2 h-4 w-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14" />
            </svg>
          </a>
        )}
      </div>
    </div>
  );
}

export default JobCard;

