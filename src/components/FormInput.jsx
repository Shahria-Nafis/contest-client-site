const FormInput = ({ label, error, required, success, loading, ...props }) => {
  return (
    <div className="form-control w-full">
      <label className="label">
        <span className="label-text font-semibold text-base-content">
          {label}
          {required && <span className="text-error ml-1">*</span>}
        </span>
      </label>
      <input
        {...props}
        disabled={loading}
        className={`input input-bordered bg-base-100 transition ${
          error 
            ? 'input-error focus:ring-error' 
            : success
            ? 'input-success focus:ring-success'
            : 'focus:ring-primary'
        } ${loading ? 'opacity-50 cursor-not-allowed' : ''}`}
      />
      {error && (
        <label className="label">
          <span className="label-text-alt text-error flex items-center gap-1">
            <svg className="w-4 h-4 inline" fill="currentColor" viewBox="0 0 20 20">
              <path fillRule="evenodd" d="M18.101 12.93a1 1 0 00-1.414-1.414L10 14.586l-6.687-6.687a1 1 0 00-1.414 1.414l8.101 8.101a1 1 0 001.414 0l8.101-8.101z" clipRule="evenodd" />
            </svg>
            {error}
          </span>
        </label>
      )}
      {success && !error && (
        <label className="label">
          <span className="label-text-alt text-success flex items-center gap-1">
            <svg className="w-4 h-4 inline" fill="currentColor" viewBox="0 0 20 20">
              <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
            </svg>
            {success}
          </span>
        </label>
      )}
    </div>
  );
};

export default FormInput;
