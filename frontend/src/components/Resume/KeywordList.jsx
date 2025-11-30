function KeywordList({ keywords, title = 'Missing Keywords' }) {
  if (!keywords || keywords.length === 0) {
    return (
      <div className="bg-green-50 border border-green-200 rounded-lg p-4">
        <p className="text-green-800 text-sm">
          ✅ Great! Your resume includes all the important keywords from the job description.
        </p>
      </div>
    );
  }

  return (
    <div className="bg-white rounded-lg shadow p-6">
      <h3 className="text-lg font-semibold text-gray-800 mb-4">{title}</h3>
      <div className="flex flex-wrap gap-2">
        {keywords.map((keyword, index) => (
          <span
            key={index}
            className="inline-flex items-center px-3 py-1 rounded-full text-sm font-medium bg-yellow-100 text-yellow-800 border border-yellow-200"
          >
            {keyword}
          </span>
        ))}
      </div>
      <p className="mt-4 text-sm text-gray-600">
        💡 Consider adding these keywords to your resume to improve ATS compatibility and match score.
      </p>
    </div>
  );
}

export default KeywordList;



