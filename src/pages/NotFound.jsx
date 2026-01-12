import { useNavigate } from 'react-router-dom';
import { FaHome, FaArrowLeft } from 'react-icons/fa';

const NotFound = () => {
  const navigate = useNavigate();

  return (
    <div className="min-h-screen bg-[#7d39e8] flex items-center justify-center px-4">
      <div className="text-center text-white space-y-8 max-w-lg">
        {/* 404 */}
        <div className="text-8xl md:text-9xl font-black opacity-20">404</div>

        {/* Icon */}
        <div className="text-6xl md:text-8xl animate-bounce">
          ❌
        </div>

        {/* Message */}
        <div className="space-y-4">
          <h1 className="text-4xl md:text-5xl font-bold">Page Not Found</h1>
          <p className="text-lg opacity-90">
            Oops! The page you're looking for doesn't exist. It might have been moved or deleted.
          </p>
        </div>

        {/* Buttons */}
        <div className="flex gap-4 justify-center flex-wrap pt-4">
          <button
            onClick={() => navigate('/')}
            className="btn btn-lg btn-primary gap-2 bg-white text-blue-600 hover:bg-gray-200 border-0"
          >
            <FaHome /> Go Home
          </button>
          <button
            onClick={() => navigate(-1)}
            className="btn btn-lg btn-ghost border-2 border-white text-white hover:bg-white/20"
          >
            <FaArrowLeft /> Go Back
          </button>
        </div>

        {/* Fun Message */}
        <p className="text-sm opacity-75 italic">
          "Not all who wander are lost, but this page seems to be!" 🗺️
        </p>
      </div>
    </div>
  );
};

export default NotFound;
 
