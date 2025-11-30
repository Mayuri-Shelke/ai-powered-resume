import { useParams, useNavigate } from 'react-router-dom';
import { useResume } from '../hooks/useResume';
import SimilarityGauge from '../components/Resume/SimilarityGauge';
import KeywordList from '../components/Resume/KeywordList';
import RewriteTable from '../components/Resume/RewriteTable';
import useAuthStore from '../store/authStore';

function Results() {
  const { id } = useParams();
  const navigate = useNavigate();
  const { data: resume, isLoading, error } = useResume(id);
  const isAuthenticated = useAuthStore((state) => state.isAuthenticated);

  if (!isAuthenticated) {
    navigate('/login');
    return null;
  }

  if (isLoading) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <p className="text-gray-500">Loading analysis...</p>
      </div>
    );
  }

  if (error || !resume) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="text-center">
          <p className="text-red-600 mb-4">Resume not found or error loading data</p>
          <button
            onClick={() => navigate('/dashboard')}
            className="px-4 py-2 bg-indigo-600 text-white rounded-md hover:bg-indigo-700"
          >
            Back to Dashboard
          </button>
        </div>
      </div>
    );
  }

  // Get similarity score from resume (if it was stored) or from upload response
  // For now, we'll need to store it in the resume model or fetch from a separate endpoint
  const similarity = resume.similarity || null;
  const atsKeywords = resume.atsKeywords || [];

  return (
    <div className="min-h-screen bg-gray-50 py-8">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="mb-6 flex justify-between items-center">
          <h1 className="text-3xl font-bold text-gray-900">Resume Analysis Results</h1>
          <div className="flex gap-2">
            <button
              onClick={() => navigate('/dashboard')}
              className="px-4 py-2 bg-gray-200 text-gray-700 rounded-md hover:bg-gray-300"
            >
              Back to Dashboard
            </button>
            <button
              onClick={() => navigate(`/matches/${id}`)}
              className="px-4 py-2 bg-green-600 text-white rounded-md hover:bg-green-700"
            >
              Find Matching Jobs
            </button>
          </div>
        </div>

        {/* Similarity Score */}
        <div className="bg-white rounded-lg shadow p-6 mb-6">
          <SimilarityGauge score={similarity} />
        </div>

        {/* Missing Keywords */}
        {atsKeywords.length > 0 && (
          <div className="mb-6">
            <KeywordList keywords={atsKeywords} />
          </div>
        )}

        {/* Resume Sections */}
        {resume.sections && (
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-6">
            {/* Skills */}
            {resume.sections.skills && resume.sections.skills.length > 0 && (
              <div className="bg-white rounded-lg shadow p-6">
                <h3 className="text-lg font-semibold text-gray-800 mb-4">Skills</h3>
                <div className="flex flex-wrap gap-2">
                  {resume.sections.skills.map((skill, idx) => (
                    <span
                      key={idx}
                      className="px-3 py-1 bg-blue-100 text-blue-800 text-sm rounded-full"
                    >
                      {skill}
                    </span>
                  ))}
                </div>
              </div>
            )}

            {/* Education */}
            {resume.sections.education && resume.sections.education.length > 0 && (
              <div className="bg-white rounded-lg shadow p-6">
                <h3 className="text-lg font-semibold text-gray-800 mb-4">Education</h3>
                <div className="space-y-3">
                  {resume.sections.education.map((edu, idx) => (
                    <div key={idx} className="border-l-4 border-indigo-500 pl-4">
                      <p className="font-medium text-gray-900">{edu.degree}</p>
                      <p className="text-sm text-gray-600">{edu.school}</p>
                      {edu.year && <p className="text-xs text-gray-500">{edu.year}</p>}
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>
        )}

        {/* Experience & Rewrites */}
        {resume.sections?.experience && resume.sections.experience.length > 0 && (
          <div className="mb-6">
            <RewriteTable
              rewrites={resume.rewrites || []}
              experience={resume.sections.experience}
            />
          </div>
        )}

        {/* Experience Details */}
        {resume.sections?.experience && resume.sections.experience.length > 0 && (
          <div className="bg-white rounded-lg shadow p-6">
            <h3 className="text-lg font-semibold text-gray-800 mb-4">Experience</h3>
            <div className="space-y-6">
              {resume.sections.experience.map((exp, idx) => (
                <div key={idx} className="border-l-4 border-indigo-500 pl-4">
                  <h4 className="font-semibold text-gray-900">{exp.role}</h4>
                  <p className="text-gray-600">{exp.company}</p>
                  {exp.duration && <p className="text-sm text-gray-500">{exp.duration}</p>}
                  <ul className="mt-2 space-y-1">
                    {exp.bullets.map((bullet, bulletIdx) => (
                      <li key={bulletIdx} className="text-sm text-gray-700 flex items-start">
                        <span className="mr-2">•</span>
                        <span>{bullet}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

export default Results;



