import { motion } from 'framer-motion';
import { FaTrophy, FaUsers, FaAward, FaRocket, FaStar, FaDollarSign, FaLock, FaChartLine, FaBolt, FaCheckCircle } from 'react-icons/fa';

const About = () => {
  return (
    <div className="container mx-auto px-4 py-8">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="max-w-4xl mx-auto"
      >
        <h1 className="text-5xl font-bold text-center mb-8">About ContestHub</h1>

        <div className="prose lg:prose-xl mx-auto mb-12">
          <p className="text-lg text-gray-600 dark:text-gray-400 text-center">
            ContestHub is the premier platform for creative competitions, bringing together talented individuals from around the world to showcase their skills, compete, and win amazing prizes.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-12">
          <motion.div
            whileHover={{ scale: 1.05 }}
            className="card bg-base-100 shadow-xl"
          >
            <div className="card-body items-center text-center">
              <FaTrophy className="text-6xl text-yellow-500 mb-4" />
              <h2 className="card-title">Our Mission</h2>
              <p>
                To empower creative minds by providing a platform where talent meets opportunity, and dreams become reality through fair competition.
              </p>
            </div>
          </motion.div>

          <motion.div
            whileHover={{ scale: 1.05 }}
            className="card bg-base-100 shadow-xl"
          >
            <div className="card-body items-center text-center">
              <FaUsers className="text-6xl text-blue-500 mb-4" />
              <h2 className="card-title">Our Community</h2>
              <p>
                Join thousands of creators, designers, writers, and innovators who trust ContestHub to showcase their talents and build their portfolios.
              </p>
            </div>
          </motion.div>

          <motion.div
            whileHover={{ scale: 1.05 }}
            className="card bg-base-100 shadow-xl"
          >
            <div className="card-body items-center text-center">
              <FaAward className="text-6xl text-purple-500 mb-4" />
              <h2 className="card-title">Fair Competition</h2>
              <p>
                We ensure transparent judging criteria, secure submissions, and timely prize distribution for all contests hosted on our platform.
              </p>
            </div>
          </motion.div>

          <motion.div
            whileHover={{ scale: 1.05 }}
            className="card bg-base-100 shadow-xl"
          >
            <div className="card-body items-center text-center">
              <FaRocket className="text-6xl text-green-500 mb-4" />
              <h2 className="card-title">Innovation</h2>
              <p>
                We continuously innovate to provide the best experience for both contest creators and participants, with cutting-edge features and tools.
              </p>
            </div>
          </motion.div>
        </div>

        <div className="card bg-[#7d39e8] text-white shadow-xl">
          <div className="card-body">
            <h2 className="card-title text-3xl mb-4">Why Choose ContestHub?</h2>
            <ul className="space-y-3">
              <li><FaStar className="inline mr-2 text-yellow-400" /> Wide variety of contest categories</li>
              <li><FaDollarSign className="inline mr-2 text-green-400" /> Competitive prize pools</li>
              <li><FaLock className="inline mr-2 text-blue-400" /> Secure and transparent platform</li>
              <li><FaTrophy className="inline mr-2 text-yellow-500" /> Recognition for winners</li>
              <li><FaChartLine className="inline mr-2 text-purple-400" /> Portfolio building opportunities</li>
              <li><FaStar className="inline mr-2 text-pink-400" /> Active community of creatives</li>
              <li><FaBolt className="inline mr-2 text-orange-400" /> Easy submission process</li>
              <li><FaCheckCircle className="inline mr-2 text-green-500" /> Fair and objective judging</li>
            </ul>
          </div>
        </div>
      </motion.div>
    </div>
  );
};

export default About;
