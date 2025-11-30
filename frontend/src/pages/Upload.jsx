import { useNavigate } from 'react-router-dom';
import ResumeUploader from '../components/ResumeUploader';
import useAuthStore from '../store/authStore';

function Upload() {
  const navigate = useNavigate();
  const isAuthenticated = useAuthStore((state) => state.isAuthenticated);

  if (!isAuthenticated) {
    navigate('/login');
    return null;
  }

  const handleSuccess = (data) => {
    // Navigate to results page with the uploaded resume ID
    navigate(`/results/${data.resumeId}`);
  };

  return (
    <div className="min-h-screen bg-gray-50 py-8">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <ResumeUploader onSuccess={handleSuccess} />
      </div>
    </div>
  );
}

export default Upload;



