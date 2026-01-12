// Color scheme constants
export const COLORS = {
  primary: "#6366f1",     // Indigo
  secondary: "#14b8a6",   // Teal
  accent: "#f97316",      // Orange
};

// Contest types
export const CONTEST_TYPES = [
  "Image Design",
  "Article Writing",
  "Business Ideas",
  "Gaming Reviews",
  "Photography",
  "Web Design",
];

// API endpoints
export const API_ENDPOINTS = {
  CONTESTS: "/contests",
  WINNERS: "/winners",
  LEADERBOARD: "/leaderboard",
  AUTH: "/auth",
  USERS: "/users",
};

// Pagination
export const PAGINATION = {
  DEFAULT_PAGE: 1,
  DEFAULT_LIMIT: 12,
  DASHBOARD_LIMIT: 10,
};

// Sort options
export const SORT_OPTIONS = [
  { value: "popular", label: "Most Popular" },
  { value: "recent", label: "Most Recent" },
  { value: "ending", label: "Ending Soon" },
  { value: "prize", label: "Highest Prize" },
];

// Filter options
export const FILTER_OPTIONS = {
  CONTEST_TYPE: CONTEST_TYPES,
  PRIZE_RANGE: [
    { min: 0, max: 10000, label: "Under ৳10,000" },
    { min: 10000, max: 50000, label: "৳10,000 - ৳50,000" },
    { min: 50000, max: 100000, label: "৳50,000 - ৳1,00,000" },
    { min: 100000, max: null, label: "Above ৳1,00,000" },
  ],
  STATUS: ["Active", "Closed", "Upcoming"],
};

// Toast messages
export const TOAST_MESSAGES = {
  SUCCESS_LOGIN: "Logged in successfully!",
  SUCCESS_LOGOUT: "Logged out successfully!",
  SUCCESS_REGISTER: "Registered successfully!",
  ERROR_NETWORK: "Network error. Please try again.",
  ERROR_UNAUTHORIZED: "Unauthorized. Please log in.",
};
