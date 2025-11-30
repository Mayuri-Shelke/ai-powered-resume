function SimilarityGauge({ score }) {
  if (score === null || score === undefined) {
    return (
      <div className="text-center p-8">
        <p className="text-gray-500">Upload a job description to see similarity score</p>
      </div>
    );
  }

  const getColor = (score) => {
    if (score >= 80) return 'text-green-600 bg-green-100 border-green-300';
    if (score >= 60) return 'text-yellow-600 bg-yellow-100 border-yellow-300';
    return 'text-red-600 bg-red-100 border-red-300';
  };

  const circumference = 2 * Math.PI * 60; // radius = 60
  const offset = circumference - (score / 100) * circumference;

  return (
    <div className="flex flex-col items-center justify-center p-6">
      <div className="relative w-48 h-48 mb-4">
        <svg className="transform -rotate-90 w-48 h-48">
          <circle
            cx="96"
            cy="96"
            r="60"
            stroke="#e5e7eb"
            strokeWidth="12"
            fill="none"
          />
          <circle
            cx="96"
            cy="96"
            r="60"
            stroke={score >= 80 ? '#10b981' : score >= 60 ? '#f59e0b' : '#ef4444'}
            strokeWidth="12"
            fill="none"
            strokeDasharray={circumference}
            strokeDashoffset={offset}
            strokeLinecap="round"
            className="transition-all duration-500"
          />
        </svg>
        <div className="absolute inset-0 flex items-center justify-center">
          <span className={`text-4xl font-bold ${getColor(score).split(' ')[0]}`}>
            {score}%
          </span>
        </div>
      </div>
      <div className="text-center">
        <h3 className="text-lg font-semibold text-gray-800 mb-2">Resume Match Score</h3>
        <p className="text-sm text-gray-600">
          {score >= 80 && 'Excellent match! Your resume aligns well with the job description.'}
          {score >= 60 && score < 80 && 'Good match. Consider adding some missing keywords.'}
          {score < 60 && 'Low match. Review the suggestions below to improve alignment.'}
        </p>
      </div>
    </div>
  );
}

export default SimilarityGauge;

