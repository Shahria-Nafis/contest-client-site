import { useState } from "react";
import { useQuery } from "@tanstack/react-query";
import { Link, useNavigate } from "react-router-dom";
import { useAuth } from "../contexts/AuthContext";
import axiosInstance from "../utils/axiosInstance";
import ContestCard from "../components/ContestCard";
import SkeletonLoader from "../components/SkeletonLoader";
import {
  FaSearch,
  FaTrophy,
  FaUsers,
  FaFire,
  FaDollarSign,
  FaArrowRight,
  FaCrown,
  FaCheckCircle,
  FaRocket,
  FaChartLine,
  FaAward,
  FaShieldAlt,
  FaStar,
  FaGraduationCap,
} from "react-icons/fa";

const Home = () => {
  const [searchTerm, setSearchTerm] = useState("");
  const navigate = useNavigate();
  const { user } = useAuth();

  const { data: popularData = { data: [] }, isLoading: popularLoading } =
    useQuery({
      queryKey: ["popularContests"],
      queryFn: async () => {
        const response = await axiosInstance.get(
          "/contests?status=approved&limit=8&sort=popular"
        );
        return response.data;
      },
    });

  const {
    data: winnersData = { recent: [], stats: {} },
    isLoading: winnersLoading,
  } = useQuery({
    queryKey: ["recentWinners"],
    queryFn: async () => {
      const response = await axiosInstance.get("/winners/recent");
      return response.data;
    },
  });

  const handleSearch = (e) => {
    e.preventDefault();
    if (searchTerm.trim()) {
      navigate(`/all-contests?q=${searchTerm}`);
    }
  };

  const popularContests = popularData.data || [];
  const recentWinners = winnersData.recent || [];
  const { totalWinners = 0, totalPrize = 0 } = winnersData.stats || {};

  return (
    <div className="min-h-screen bg-base-100 dark:bg-base-100">
      {/* 1. HERO SECTION */}
      <section className="relative bg-linear-to-br from-primary via-primary/80 to-secondary dark:from-primary dark:via-primary/70 dark:to-secondary pt-20 pb-32 lg:pt-32 lg:pb-40 text-base-content dark:text-white overflow-hidden">
        <div className="absolute inset-0 opacity-10 pointer-events-none">
          <div className="absolute top-10 left-10 w-72 h-72 bg-white/30 dark:bg-white/10 rounded-full blur-3xl"></div>
          <div className="absolute bottom-10 right-10 w-72 h-72 bg-accent/50 dark:bg-accent/30 rounded-full blur-3xl"></div>
        </div>

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="text-center space-y-8 animate-fadeIn">
            <h1 className="text-5xl sm:text-6xl lg:text-7xl font-bold   ">
              Unleash Your
              <br />
              <span className="text-5xl sm:text-6xl lg:text-7xl font-bold">
                Creative Talent
              </span>
            </h1>
            <p className="text-xl sm:text-2xl opacity-95 max-w-3xl mx-auto leading-relaxed">
              Join amazing contests, showcase your skills, win prizes, and connect
              with creative minds worldwide. Your talent deserves recognition.
            </p>

            <form onSubmit={handleSearch} className="mt-10">
              <div className="flex flex-col sm:flex-row gap-3 max-w-2xl mx-auto">
                <input
                  type="text"
                  placeholder="Search contests by name or category..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="flex-1 px-6 py-4 rounded-xl bg-white/20 backdrop-blur-sm text-base-content dark:text-white placeholder-base-content/60 dark:placeholder-white/60 border-4 border:ring-2 border-accent  transition"
                />
                <button
                  type="submit"
                  className="px-8 py-4 bg-accent hover:bg-accent/90 text-white font-bold rounded-xl flex items-center justify-center gap-2 transition transform hover:scale-105"
                >
                  <FaSearch /> Search
                </button>
              </div>
            </form>

            <div className="grid grid-cols-2 md:grid-cols-4 gap-6 mt-16 pt-12 border-t border-white/20">
              <div className="text-center">
                <div className="text-3xl sm:text-4xl font-bold">{totalWinners}+</div>
                <p className="text-sm opacity-90 mt-1">Total Winners</p>
              </div>
              <div className="text-center">
                <div className="text-3xl sm:text-4xl font-bold">
                  ৳ {(totalPrize / 100000).toFixed(1)}L+
                </div>
                <p className="text-sm opacity-90 mt-1">Prize Money</p>
              </div>
              <div className="text-center">
                <div className="text-3xl sm:text-4xl font-bold">5K+</div>
                <p className="text-sm opacity-90 mt-1">Active Users</p>
              </div>
              <div className="text-center">
                <div className="text-3xl sm:text-4xl font-bold">50+</div>
                <p className="text-sm opacity-90 mt-1">Active Contests</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 2. FEATURES SECTION */}
      <section className="py-20 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-4xl sm:text-5xl font-bold text-base-content dark:text-base-content mb-4">
              Why ContestHub?
            </h2>
            <p className="text-lg text-base-content/70 dark:text-base-content/70 max-w-2xl mx-auto">
              Everything you need to compete, grow, and succeed
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {[
              {
                icon: FaTrophy,
                title: "Win Amazing Prizes",
                desc: "Compete in contests and win exciting rewards, cash prizes, and recognition",
              },
              {
                icon: FaUsers,
                title: "Connect & Collaborate",
                desc: "Meet talented people, build networks, and discover opportunities",
              },
              {
                icon: FaRocket,
                title: "Grow Your Skills",
                desc: "Challenge yourself and improve your abilities in a supportive community",
              },
              {
                icon: FaChartLine,
                title: "Track Progress",
                desc: "Monitor your performance, see your growth, and celebrate achievements",
              },
              {
                icon: FaShieldAlt,
                title: "Secure & Fair",
                desc: "Transparent judging process and secure platform for all participants",
              },
              {
                icon: FaGraduationCap,
                title: "Learn & Improve",
                desc: "Get feedback from judges and learn from other talented creators",
              },
            ].map((feature, idx) => (
              <div
                key={idx}
                className="p-8 rounded-2xl bg-base-100 border border-base-300 dark:border-base-300 hover:border-primary/50 hover:shadow-xl transition-all duration-300 group"
              >
                <div className="w-16 h-16 rounded-xl bg-linear-to-br from-primary to-secondary flex items-center justify-center mb-6 group-hover:scale-110 transition-transform">
                  <feature.icon className="text-base-content dark:text-white text-2xl" />
                </div>
                <h3 className="text-xl font-bold text-base-content dark:text-base-content mb-3">
                  {feature.title}
                </h3>
                <p className="text-base-content/70 dark:text-base-content/70">
                  {feature.desc}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 3. POPULAR CONTESTS SECTION */}
      <section className="py-20 px-4 sm:px-6 lg:px-8 bg-base-200 dark:bg-base-200">
        <div className="max-w-7xl mx-auto">
          <div className="flex items-center justify-between mb-12 flex-wrap gap-4">
            <div>
              <h2 className="text-4xl sm:text-5xl font-bold text-base-content dark:text-base-content mb-2 flex items-center gap-3">
                <FaFire className="text-accent" />
                Trending Now
              </h2>
              <p className="text-base-content/70 dark:text-base-content/70">
                Most popular contests with highest participation
              </p>
            </div>
            <Link to="/all-contests" className="btn btn-primary text-white gap-2">
              View All <FaArrowRight />
            </Link>
          </div>

          {popularLoading ? (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
              <SkeletonLoader count={4} type="card" />
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
              {popularContests.map((contest) => (
                <ContestCard key={contest._id} contest={contest} />
              ))}
            </div>
          )}
        </div>
      </section>

      {/* 4. RECENT WINNERS */}
      <section className="py-20 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-4xl sm:text-5xl font-bold text-base-content dark:text-base-content mb-2 flex items-center justify-center gap-3">
              <FaCrown className="text-accent" />
              Our Champions
            </h2>
            <p className="text-base-content/70 dark:text-base-content/70">
              Meet the winners who earned their success
            </p>
          </div>

          {winnersLoading ? (
            <SkeletonLoader count={4} type="table" />
          ) : recentWinners.length > 0 ? (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              {recentWinners.slice(0, 4).map((contest, idx) => (
                <div
                  key={contest._id}
                  className="card bg-base-100 border border-base-300 shadow-lg hover:shadow-xl transition overflow-hidden group"
                >
                  <figure className="h-40 relative overflow-hidden bg-linear-to-br from-primary to-secondary">
                    {contest.image && (
                      <>
                        <img
                          src={contest.image}
                          alt={contest.name}
                          className="w-full h-full object-cover group-hover:scale-110 transition-transform"
                        />
                        <div className="absolute inset-0 bg-black/20"></div>
                      </>
                    )}
                    <div className="absolute top-4 right-4 bg-accent text-white px-3 py-1 rounded-full flex items-center gap-2 text-sm font-bold">
                      <FaCrown /> #{idx + 1}
                    </div>
                  </figure>
                  <div className="card-body p-6">
                    <h3 className="card-title text-xl text-base-content dark:text-base-content line-clamp-2">
                      {contest.name}
                    </h3>
                    <div className="flex items-center gap-4 my-4">
                      {contest.winner?.user?.photoURL && (
                        <img
                          src={contest.winner.user.photoURL}
                          alt={contest.winner.user.displayName}
                          className="w-12 h-12 rounded-full object-cover border-2 border-primary"
                        />
                      )}
                      <div>
                        <p className="text-sm text-base-content/60">Winner</p>
                        <p className="font-bold text-base-content dark:text-base-content">
                          {contest.winner?.user?.displayName || "Anonymous"}
                        </p>
                      </div>
                    </div>
                    <div className="divider my-2"></div>
                    <div className="flex justify-between items-center text-sm">
                      <span className="flex items-center gap-2 text-base-content/70">
                        <FaDollarSign className="text-accent" />
                        ৳ {contest.prizeMoney?.toLocaleString() || "TBA"}
                      </span>
                      <span className="badge badge-primary text-white">
                        <FaAward className="mr-1" />
                        Champion
                      </span>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          ) : (
            <div className="text-center py-16 bg-base-200 rounded-2xl">
              <p className="text-base-content/70 text-lg">
                Winners will be announced as contests conclude
              </p>
            </div>
          )}
        </div>
      </section>

      {/* 5. HOW IT WORKS */}
      <section className="py-20 px-4 sm:px-6 lg:px-8 bg-base-200 dark:bg-base-200">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-4xl sm:text-5xl font-bold text-base-content dark:text-base-content mb-4">
              How It Works
            </h2>
            <p className="text-base-content/70 dark:text-base-content/70 max-w-2xl mx-auto">
              Get started in 4 simple steps
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
            {[
              { step: 1, title: "Sign Up", desc: "Create your free account" },
              { step: 2, title: "Browse", desc: "Explore available contests" },
              { step: 3, title: "Participate", desc: "Submit your best work" },
              { step: 4, title: "Win", desc: "Claim your prizes" },
            ].map((item, idx) => (
              <div key={idx} className="relative">
                <div className="text-center">
                  <div className="w-16 h-16 rounded-full bg-linear-to-br from-primary to-secondary text-base-content dark:text-white flex items-center justify-center text-2xl font-bold mx-auto mb-4">
                    {item.step}
                  </div>
                  <h3 className="font-bold text-lg text-base-content dark:text-base-content mb-2">
                    {item.title}
                  </h3>
                  <p className="text-base-content/70 dark:text-base-content/70">
                    {item.desc}
                  </p>
                </div>
                {idx < 3 && (
                  <div className="hidden md:block absolute top-8 -right-3 text-3xl text-primary/30">
                    →
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 6. STATISTICS */}
      <section className="py-20 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
            {[
              {
                icon: FaUsers,
                stat: "5K+",
                label: "Active Members",
              },
              {
                icon: FaTrophy,
                stat: totalWinners,
                label: "Total Winners",
              },
              {
                icon: FaDollarSign,
                stat: `৳${(totalPrize / 100000).toFixed(1)}L+`,
                label: "Prize Money Distributed",
              },
              {
                icon: FaFire,
                stat: "50+",
                label: "Active Contests",
              },
            ].map((item, idx) => (
              <div
                key={idx}
                className="p-8 text-center rounded-2xl bg-linear-to-br from-primary/10 to-secondary/10 border border-primary/20 hover:border-primary hover:shadow-lg transition"
              >
                <div className="w-16 h-16 rounded-full bg-linear-to-br from-primary to-secondary flex items-center justify-center mx-auto mb-6">
                  <item.icon className="text-base-content dark:text-white text-2xl" />
                </div>
                <div className="text-4xl font-bold text-primary dark:text-primary mb-2">
                  {item.stat}
                </div>
                <p className="text-base-content/70 dark:text-base-content/70">
                  {item.label}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 7. CATEGORIES */}
      <section className="py-20 px-4 sm:px-6 lg:px-8 bg-base-200 dark:bg-base-200">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-4xl sm:text-5xl font-bold text-base-content dark:text-base-content mb-4">
              Contest Categories
            </h2>
            <p className="text-base-content/70 dark:text-base-content/70">
              Find contests in your area of expertise
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {[
              "Image Design",
              "Article Writing",
              "Business Ideas",
              "Gaming Reviews",
              "Photography",
              "Web Design",
            ].map((category, idx) => (
              <Link
                key={idx}
                to={`/all-contests?type=${category}`}
                className="p-8 rounded-2xl bg-base-100 border border-base-300 hover:border-primary hover:shadow-lg hover:bg-primary/5 transition text-center group"
              >
                <div className="text-4xl mb-4 group-hover:scale-125 transition-transform">
                  {["🎨", "✍️", "💡", "🎮", "📷", "🌐"][idx]}
                </div>
                <h3 className="text-xl font-bold text-base-content dark:text-base-content group-hover:text-primary transition">
                  {category}
                </h3>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* 8. TESTIMONIALS */}
      <section className="py-20 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-4xl sm:text-5xl font-bold text-base-content dark:text-base-content mb-4">
              What Winners Say
            </h2>
            <p className="text-base-content/70 dark:text-base-content/70">
              Real experiences from our community
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              {
                name: "Sarah Ahmed",
                role: "Graphic Designer",
                content:
                  "ContestHub transformed my creative career. I won 5 contests and gained amazing networking opportunities!",
              },
              {
                name: "Md. Hassan",
                role: "Writer",
                content:
                  "The platform is fair, transparent, and supports creators. I'm earning consistently while improving my skills.",
              },
              {
                name: "Fatima Khan",
                role: "Photographer",
                content:
                  "Amazing experience! The community is supportive and the contests are well-organized. Highly recommended!",
              },
            ].map((testimonial, idx) => (
              <div
                key={idx}
                className="p-8 rounded-2xl bg-base-100 border border-base-300 hover:border-primary/50 hover:shadow-lg transition"
              >
                <div className="flex gap-1 mb-4">
                  {[...Array(5)].map((_, i) => (
                    <FaStar key={i} className="text-accent" />
                  ))}
                </div>
                <p className="text-base-content/70 dark:text-base-content/70 mb-6 italic">
                  "{testimonial.content}"
                </p>
                <div className="border-t border-base-300 pt-4">
                  <p className="font-bold text-base-content dark:text-base-content">
                    {testimonial.name}
                  </p>
                  <p className="text-sm text-base-content/60">{testimonial.role}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 9. FAQ */}
      <section className="py-20 px-4 sm:px-6 lg:px-8 bg-base-200 dark:bg-base-200">
        <div className="max-w-3xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-4xl sm:text-5xl font-bold text-base-content dark:text-base-content mb-4">
              Frequently Asked Questions
            </h2>
            <p className="text-base-content/70 dark:text-base-content/70">
              Have questions? We have answers.
            </p>
          </div>

          <div className="space-y-4">
            {[
              {
                q: "How do I register for a contest?",
                a: "Sign up for a free account, log in, and browse available contests. Click on any contest to register.",
              },
              {
                q: "When do I receive my prize?",
                a: "Winners are announced within 7 days of contest deadline. Prizes are distributed within 2-3 business days.",
              },
              {
                q: "Can I participate in multiple contests?",
                a: "Yes! You can participate in as many contests as you want simultaneously.",
              },
              {
                q: "Is there a fee to join?",
                a: "ContestHub is completely free to join and participate. No hidden charges.",
              },
            ].map((faq, idx) => (
              <details
                key={idx}
                className="p-6 rounded-2xl bg-base-100 border border-base-300 group cursor-pointer hover:border-primary/50"
              >
                <summary className="font-bold text-lg text-base-content dark:text-base-content flex items-center gap-3">
                  <FaCheckCircle className="text-primary shrink-0" />
                  {faq.q}
                </summary>
                <p className="mt-4 text-base-content/70 dark:text-base-content/70 ml-8">
                  {faq.a}
                </p>
              </details>
            ))}
          </div>

          <div className="text-center mt-8">
            <Link to="/faq" className="btn btn-outline btn-primary">
              View All FAQs
            </Link>
          </div>
        </div>
      </section>

      {/* 10. NEWSLETTER */}
      <section className="py-20 px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl mx-auto text-center">
          <h2 className="text-4xl sm:text-5xl font-bold text-base-content dark:text-base-content mb-4">
            Stay Updated
          </h2>
          <p className="text-base-content/70 dark:text-base-content/70 mb-8">
            Get news about latest contests, winners, and opportunities
          </p>

          <form className="flex flex-col sm:flex-row gap-3" onSubmit={(e) => e.preventDefault()}>
            <input
              type="email"
              placeholder="Enter your email"
              className="flex-1 px-6 py-3 rounded-xl border border-base-300 focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent dark:bg-base-300 dark:border-base-300"
            />
            <button
              type="submit"
              className="px-8 py-3 bg-primary hover:bg-primary/90 text-white font-bold rounded-xl transition transform hover:scale-105"
            >
              Subscribe
            </button>
          </form>
        </div>
      </section>

      {/* 11. CTA FINAL */}
      <section className="py-20 px-4 sm:px-6 lg:px-8 bg-linear-to-br from-primary/10 to-secondary/10">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-4xl sm:text-5xl font-bold text-base-content dark:text-base-content mb-6">
            Ready to Compete?
          </h2>
          <p className="text-lg text-base-content/70 dark:text-base-content/70 mb-8 max-w-2xl mx-auto">
            Join thousands of talented creators. Sign up today and start winning!
          </p>

          {user ? (
            <Link to="/all-contests" className="btn btn-lg btn-primary text-white gap-2">
              Explore Contests <FaArrowRight />
            </Link>
          ) : (
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link to="/register" className="btn btn-lg btn-primary text-white gap-2">
                Get Started <FaArrowRight />
              </Link>
              <Link to="/about" className="btn btn-lg btn-outline btn-primary">
                Learn More
              </Link>
            </div>
          )}
        </div>
      </section>
    </div>
  );
};

export default Home;
