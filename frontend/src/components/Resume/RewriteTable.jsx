function RewriteTable({ rewrites, experience }) {
  if (!rewrites || rewrites.length === 0) {
    return null;
  }

  // Match rewrites with experience bullets
  const rewriteData = experience?.flatMap((exp, expIndex) =>
    exp.bullets.map((bullet, bulletIndex) => ({
      role: exp.role,
      company: exp.company,
      original: bullet,
      rewritten: rewrites[expIndex * exp.bullets.length + bulletIndex] || bullet
    }))
  ) || [];

  if (rewriteData.length === 0) {
    return null;
  }

  return (
    <div className="bg-white rounded-lg shadow p-6">
      <h3 className="text-lg font-semibold text-gray-800 mb-4">
        AI-Suggested Resume Improvements
      </h3>
      <div className="overflow-x-auto">
        <table className="min-w-full divide-y divide-gray-200">
          <thead className="bg-gray-50">
            <tr>
              <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                Role
              </th>
              <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                Original
              </th>
              <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                Suggested Rewrite
              </th>
            </tr>
          </thead>
          <tbody className="bg-white divide-y divide-gray-200">
            {rewriteData.map((item, index) => (
              <tr key={index} className="hover:bg-gray-50">
                <td className="px-4 py-3 whitespace-nowrap text-sm font-medium text-gray-900">
                  <div>{item.role}</div>
                  <div className="text-xs text-gray-500">{item.company}</div>
                </td>
                <td className="px-4 py-3 text-sm text-gray-700">
                  {item.original}
                </td>
                <td className="px-4 py-3 text-sm text-green-700 font-medium">
                  {item.rewritten}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <p className="mt-4 text-xs text-gray-500">
        💡 These suggestions include missing keywords while maintaining accuracy. Review and apply changes manually.
      </p>
    </div>
  );
}

export default RewriteTable;



