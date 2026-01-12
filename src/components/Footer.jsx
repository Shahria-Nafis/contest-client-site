import { FaTrophy, FaFacebook, FaTwitter, FaLinkedin, FaInstagram, FaPhone, FaEnvelope, FaMapMarkerAlt } from 'react-icons/fa';
import { Link } from 'react-router-dom';

const Footer = () => {
  return (
    <footer className="bg-base-100 dark:bg-base-100 text-base-content border-t border-base-300 dark:border-base-300">
      {/* Main Footer Content */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-8 mb-12">
          {/* Brand Section */}
          <div className="lg:col-span-1">
            <Link to="/" className="flex items-center gap-2 mb-4">
              <div className="w-10 h-10 rounded-lg bg-linear-to-br from-primary to-secondary flex items-center justify-center text-white">
                <FaTrophy size={20} />
              </div>
              <span className="text-xl font-bold text-primary">ContestHub</span>
            </Link>
            <p className="text-sm text-base-content/70 mb-4">
              A vibrant platform for creators to compete, showcase their talents, and win amazing prizes.
            </p>
            <div className="flex gap-3">
              <a
                href="https://facebook.com"
                target="_blank"
                rel="noopener noreferrer"
                className="btn btn-ghost btn-sm btn-circle hover:bg-primary hover:text-white transition"
                title="Facebook"
              >
                <FaFacebook size={18} />
              </a>
              <a
                href="https://twitter.com"
                target="_blank"
                rel="noopener noreferrer"
                className="btn btn-ghost btn-sm btn-circle hover:bg-primary hover:text-white transition"
                title="Twitter"
              >
                <FaTwitter size={18} />
              </a>
              <a
                href="https://linkedin.com"
                target="_blank"
                rel="noopener noreferrer"
                className="btn btn-ghost btn-sm btn-circle hover:bg-primary hover:text-white transition"
                title="LinkedIn"
              >
                <FaLinkedin size={18} />
              </a>
              <a
                href="https://instagram.com"
                target="_blank"
                rel="noopener noreferrer"
                className="btn btn-ghost btn-sm btn-circle hover:bg-primary hover:text-white transition"
                title="Instagram"
              >
                <FaInstagram size={18} />
              </a>
            </div>
          </div>

          {/* Product Links */}
          <div>
            <h3 className="font-bold text-lg mb-4">Product</h3>
            <ul className="space-y-2">
              <li>
                <Link to="/all-contests" className="text-base-content/70 hover:text-primary transition">
                  All Contests
                </Link>
              </li>
              <li>
                <Link to="/leaderboard" className="text-base-content/70 hover:text-primary transition">
                  Leaderboard
                </Link>
              </li>
              <li>
                <Link to="/faq" className="text-base-content/70 hover:text-primary transition">
                  FAQ
                </Link>
              </li>
              <li>
                <Link to="/about" className="text-base-content/70 hover:text-primary transition">
                  About Us
                </Link>
              </li>
            </ul>
          </div>

          {/* Company Links */}
          <div>
            <h3 className="font-bold text-lg mb-4">Company</h3>
            <ul className="space-y-2">
              <li>
                <Link to="/about" className="text-base-content/70 hover:text-primary transition">
                  About
                </Link>
              </li>
              <li>
                <Link to="/contact" className="text-base-content/70 hover:text-primary transition">
                  Contact Us
                </Link>
              </li>
              <li>
                <Link to="/terms-and-conditions" className="text-base-content/70 hover:text-primary transition">
                  Terms & Conditions
                </Link>
              </li>
              <li>
                <a href="#privacy" className="text-base-content/70 hover:text-primary transition">
                  Privacy Policy
                </a>
              </li>
            </ul>
          </div>

          {/* Resources */}
          <div>
            <h3 className="font-bold text-lg mb-4">Resources</h3>
            <ul className="space-y-2">
              <li>
                <a href="#blog" className="text-base-content/70 hover:text-primary transition">
                  Blog
                </a>
              </li>
              <li>
                <a href="#help" className="text-base-content/70 hover:text-primary transition">
                  Help Center
                </a>
              </li>
              <li>
                <a href="#community" className="text-base-content/70 hover:text-primary transition">
                  Community
                </a>
              </li>
              <li>
                <a href="#status" className="text-base-content/70 hover:text-primary transition">
                  Status
                </a>
              </li>
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h3 className="font-bold text-lg mb-4">Get in Touch</h3>
            <ul className="space-y-3">
              <li className="flex items-start gap-3">
                <FaPhone className="text-primary mt-1 shrink-0" />
                <span className="text-sm text-base-content/70">+880 1700 000000</span>
              </li>
              <li className="flex items-start gap-3">
                <FaEnvelope className="text-primary mt-1 shrink-0" />
                <a href="mailto:support@contesthub.com" className="text-sm text-base-content/70 hover:text-primary transition">
                  support@contesthub.com
                </a>
              </li>
              <li className="flex items-start gap-3">
                <FaMapMarkerAlt className="text-primary mt-1 shrink-0" />
                <span className="text-sm text-base-content/70">Dhaka, Bangladesh</span>
              </li>
            </ul>
          </div>
        </div>

        {/* Divider */}
        <div className="divider"></div>

        {/* Bottom Footer */}
        <div className="flex flex-col md:flex-row items-center justify-between text-sm text-base-content/60">
          <p>&copy; 2025 ContestHub. All rights reserved.</p>
          <div className="flex gap-6 mt-4 md:mt-0">
            <a href="#privacy" className="hover:text-primary transition">
              Privacy Policy
            </a>
            <a href="#terms" className="hover:text-primary transition">
              Terms of Service
            </a>
            <a href="#cookies" className="hover:text-primary transition">
              Cookie Policy
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
