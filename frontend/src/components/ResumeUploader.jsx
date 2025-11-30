import { useState } from 'react';
import { useUploadResume } from '../hooks/useResume';
import { useDropzone } from 'react-dropzone';

function ResumeUploader({ onSuccess }) {
  const [file, setFile] = useState(null);
  const [jd, setJd] = useState('');
  const uploadMutation = useUploadResume();

  const { getRootProps, getInputProps, isDragActive } = useDropzone({
    accept: {
      'application/pdf': ['.pdf'],
      'application/vnd.openxmlformats-officedocument.wordprocessingml.document': ['.docx']
    },
    maxFiles: 1,
    onDrop: (acceptedFiles) => {
      if (acceptedFiles.length > 0) {
        setFile(acceptedFiles[0]);
      }
    }
  });

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!file) {
      alert('Please select a resume file');
      return;
    }
    uploadMutation.mutate(
      { file, jobDescription: jd },
      {
        onSuccess: (data) => {
          if (onSuccess) onSuccess(data);
          setFile(null);
          setJd('');
        }
      }
    );
  };

  return (
    <div className="bg-white rounded-lg shadow p-6">
      <h2 className="text-2xl font-bold text-gray-800 mb-6">Upload Resume & Analyze</h2>
      
      <form onSubmit={handleSubmit} className="space-y-6">
        {/* File Upload Area */}
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">
            Resume File (PDF or DOCX)
          </label>
          <div
            {...getRootProps()}
            className={`border-2 border-dashed rounded-lg p-8 text-center cursor-pointer transition-colors ${
              isDragActive
                ? 'border-indigo-500 bg-indigo-50'
                : 'border-gray-300 hover:border-indigo-400'
            }`}
          >
            <input {...getInputProps()} />
            {file ? (
              <div className="space-y-2">
                <p className="text-sm font-medium text-gray-700">✓ {file.name}</p>
                <button
                  type="button"
                  onClick={(e) => {
                    e.stopPropagation();
                    setFile(null);
                  }}
                  className="text-sm text-red-600 hover:text-red-700"
                >
                  Remove
                </button>
              </div>
            ) : (
              <div>
                <p className="text-gray-600">
                  {isDragActive
                    ? 'Drop the file here...'
                    : 'Drag & drop a resume file here, or click to select'}
                </p>
                <p className="text-xs text-gray-500 mt-2">PDF or DOCX, max 10MB</p>
              </div>
            )}
          </div>
        </div>

        {/* Job Description Textarea */}
        <div>
          <label htmlFor="jobDescription" className="block text-sm font-medium text-gray-700 mb-2">
            Job Description (Optional)
          </label>
          <textarea
            id="jobDescription"
            value={jd}
            onChange={(e) => setJd(e.target.value)}
            placeholder="Paste the job description here to get similarity score and ATS suggestions..."
            rows={8}
            className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-indigo-500 focus:border-indigo-500"
          />
          <p className="text-xs text-gray-500 mt-1">
            Leave empty if you only want to upload and parse your resume
          </p>
        </div>

        {/* Error Display */}
        {uploadMutation.isError && (
          <div className="rounded-md bg-red-50 p-4">
            <p className="text-sm text-red-800">
              {uploadMutation.error?.response?.data?.error || 'Upload failed. Please try again.'}
            </p>
          </div>
        )}

        {/* Submit Button */}
        <button
          type="submit"
          disabled={uploadMutation.isLoading || !file}
          className="w-full flex justify-center py-3 px-4 border border-transparent rounded-md shadow-sm text-sm font-medium text-white bg-indigo-600 hover:bg-indigo-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-indigo-500 disabled:opacity-50 disabled:cursor-not-allowed"
        >
          {uploadMutation.isLoading ? (
            <span className="flex items-center">
              <svg className="animate-spin -ml-1 mr-3 h-5 w-5 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
              </svg>
              Processing...
            </span>
          ) : (
            'Upload & Analyze Resume'
          )}
        </button>
      </form>
    </div>
  );
}

export default ResumeUploader;