// Utility functions for common tasks

/**
 * Truncate text to specified length
 */
export const truncateText = (text, length = 100) => {
  if (!text) return "";
  return text.length > length ? `${text.substring(0, length)}...` : text;
};

/**
 * Format currency
 */
export const formatCurrency = (amount) => {
  return new Intl.NumberFormat("en-US", {
    style: "currency",
    currency: "BDT",
  }).format(amount);
};

/**
 * Format date
 */
export const formatDate = (date) => {
  return new Intl.DateTimeFormat("en-US", {
    year: "numeric",
    month: "short",
    day: "numeric",
  }).format(new Date(date));
};

/**
 * Calculate days remaining
 */
export const daysRemaining = (endDate) => {
  const now = new Date();
  const end = new Date(endDate);
  const diff = end - now;
  return Math.ceil(diff / (1000 * 60 * 60 * 24));
};

/**
 * Check if contest is active
 */
export const isContestActive = (status) => {
  return status?.toLowerCase() === "active" || status?.toLowerCase() === "approved";
};

/**
 * Validate email
 */
export const validateEmail = (email) => {
  const re = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  return re.test(email);
};

/**
 * Validate password strength
 */
export const validatePassword = (password) => {
  return password.length >= 6;
};

/**
 * Get initials from name
 */
export const getInitials = (name = "") => {
  return name
    .split(" ")
    .map((n) => n[0])
    .join("")
    .toUpperCase();
};

/**
 * Debounce function
 */
export const debounce = (func, delay) => {
  let timeoutId;
  return (...args) => {
    clearTimeout(timeoutId);
    timeoutId = setTimeout(() => func(...args), delay);
  };
};

/**
 * Get status badge color
 */
export const getStatusColor = (status) => {
  const statusMap = {
    active: "badge-success",
    closed: "badge-error",
    upcoming: "badge-warning",
    approved: "badge-info",
    pending: "badge-warning",
    rejected: "badge-error",
  };
  return statusMap[status?.toLowerCase()] || "badge-neutral";
};

/**
 * Convert file to base64
 */
export const fileToBase64 = (file) => {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.readAsDataURL(file);
    reader.onload = () => resolve(reader.result);
    reader.onerror = (error) => reject(error);
  });
};

/**
 * Class name utility
 */
export const cn = (...classes) => {
  return classes.filter(Boolean).join(" ");
};
