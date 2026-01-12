import { Link } from "react-router-dom";
import { FaUsers, FaCalendar, FaTrophy } from "react-icons/fa";
import { formatDate, daysRemaining } from "../utils/helpers";

const ContestCard = ({ contest }) => {
  const {
    _id,
    name,
    image,
    description,
    participantsCount,
    contestType,
    status,
    deadline,
    prizeMoney,
  } = contest || {};

  const daysLeft = deadline ? daysRemaining(deadline) : null;
  const isActive = status?.toLowerCase() === "approved" || status?.toLowerCase() === "active";

  return (
    <div className="group h-full rounded-2xl border border-base-300 dark:border-base-300 bg-base-100 dark:bg-base-200 overflow-hidden hover:shadow-xl hover:border-primary/50 transition-all duration-300 flex flex-col">
      {/* Image Container */}
      <div className="h-48 w-full overflow-hidden bg-base-300 relative">
        {image ? (
          <img
            src={image}
            alt={name}
            className="h-full w-full object-cover group-hover:scale-110 transition-transform duration-300"
          />
        ) : (
          <div className="w-full h-full bg-linear-to-br from-primary/20 to-secondary/20 flex items-center justify-center">
            <FaTrophy size={48} className="text-primary opacity-20" />
          </div>
        )}
        
        {/* Status Badge */}
        <div className="absolute top-3 right-3 flex gap-2">
          <span className={`badge gap-1 capitalize font-semibold ${
            isActive ? "badge-success" : "badge-warning"
          }`}>
            {status}
          </span>
        </div>

        {/* Participants Overlay */}
        <div className="absolute bottom-0 left-0 right-0 bg-linear-to-t from-black/60 to-transparent p-3 opacity-0 group-hover:opacity-100 transition-opacity">
          <div className="flex items-center gap-1 text-white text-sm font-semibold">
            <FaUsers size={14} />
            {participantsCount || 0} Participants
          </div>
        </div>
      </div>

      {/* Content Container */}
      <div className="p-5 flex-1 flex flex-col gap-4">
        {/* Title & Type */}
        <div className="flex-1">
          <h3 className="text-lg font-bold text-base-content dark:text-base-content line-clamp-2 mb-2">
            {name || "Untitled Contest"}
          </h3>
          <p className="text-sm text-base-content/70 dark:text-base-content/70 leading-relaxed line-clamp-2 min-h-10">
            {description || "No description available"}
          </p>
        </div>

        {/* Meta Info */}
        <div className="space-y-2 pt-2 border-t border-base-300">
          {/* Contest Type */}
          <div className="flex items-center justify-between text-xs">
            <span className="text-base-content/60">Type:</span>
            <span className="badge badge-primary/20 text-primary font-semibold capitalize">
              {contestType || "General"}
            </span>
          </div>

          {/* Prize & Deadline */}
          <div className="flex items-center justify-between text-xs">
            <span className="flex items-center gap-1 text-base-content/60">
              <FaTrophy size={12} />
              Prize:
            </span>
            <span className="font-semibold text-accent">
              ৳ {prizeMoney?.toLocaleString() || "TBA"}
            </span>
          </div>

          {/* Days Remaining */}
          {daysLeft !== null && (
            <div className="flex items-center justify-between text-xs">
              <span className="flex items-center gap-1 text-base-content/60">
                <FaCalendar size={12} />
                Deadline:
              </span>
              <span className={`font-semibold ${
                daysLeft <= 0 ? "text-error" : daysLeft <= 7 ? "text-warning" : "text-success"
              }`}>
                {daysLeft <= 0 ? "Closed" : `${daysLeft}d left`}
              </span>
            </div>
          )}
        </div>

        {/* View Details Button */}
        <Link
          to={`/contest/${_id}`}
          className="w-full btn btn-primary btn-sm text-white font-semibold mt-2 group/btn"
        >
          View Details
          <svg
            className="w-4 h-4 group-hover/btn:translate-x-1 transition-transform"
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={2}
              d="M9 5l7 7-7 7"
            />
          </svg>
        </Link>
      </div>
    </div>
  );
};

export default ContestCard;
