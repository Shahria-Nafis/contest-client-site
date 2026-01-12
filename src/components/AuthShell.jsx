const AuthShell = ({
  title,
  subtitle,
  children,
  footer,
  accentColor = 'var(--color-accent)',
  illustration = 'https://images.unsplash.com/photo-1521737604893-d14cc237f11d?auto=format&fit=crop&w=1200&q=80'
}) => {
  return (
    <div className="min-h-screen flex items-center justify-center px-4 py-10 bg-[#7d39e8]">
      <div className="max-w-6xl w-full grid lg:grid-cols-[1.1fr_0.9fr] bg-[var(--color-surface)] rounded-[30px] shadow-[0_20px_60px_rgba(7,12,26,0.35)] overflow-hidden border border-white/60">
        <div className="hidden lg:flex relative bg-black p-6 items-center justify-center">
          <div className="relative w-full h-full flex items-center justify-center">
            <div className="w-full max-w-[540px] h-full bg-[#0a1124] rounded-[28px] shadow-[0_15px_50px_rgba(0,0,0,0.45)] p-4">
              <img
                src={illustration}
                alt="Auth illustration"
                className="w-full h-full object-cover rounded-[22px] border border-white/10 shadow-[inset_0_0_0_1px_rgba(255,255,255,0.12)]"
              />
            </div>
          </div>
        </div>

        <div className="p-8 md:p-12 bg-[var(--color-surface)] flex flex-col justify-center">
          <div className="space-y-3 mb-8 text-center lg:text-left">
            <div className="inline-flex items-center gap-2 text-sm font-semibold" style={{ color: accentColor }}>
              <span className="w-2 h-2 rounded-full" style={{ backgroundColor: accentColor }} />
              Welcome
            </div>
            <h1 className="text-3xl md:text-4xl font-bold text-[#0b1227]">{title}</h1>
            {subtitle && <p className="text-gray-600">{subtitle}</p>}
          </div>

          <div className="space-y-6">{children}</div>

          {footer && <div className="mt-8 text-center lg:text-left text-sm text-gray-700">{footer}</div>}
        </div>
      </div>
    </div>
  );
};

export default AuthShell;