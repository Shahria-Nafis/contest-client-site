import { useForm } from 'react-hook-form';
import { Link, useNavigate, useLocation } from 'react-router-dom';
import { useAuth } from '../../contexts/AuthContext';
import { FaGoogle, FaUserShield } from 'react-icons/fa';
import Swal from 'sweetalert2';
import AuthShell from '../../components/AuthShell';

const Login = () => {
  const { register, handleSubmit, formState: { errors }, setValue } = useForm();
  const { loginUser, googleSignIn, setLoading } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();
  const from = location.state?.from || '/';
  const demoEmail = import.meta.env.VITE_DEMO_EMAIL || 'demo@contesthub.com';
  const demoPassword = import.meta.env.VITE_DEMO_PASSWORD || 'demo1234';

  const onSubmit = async (data) => {
    try {
      await loginUser(data.email, data.password);
      Swal.fire({
        icon: 'success',
        title: 'Login Successful!',
        text: 'Welcome back to ContestHub',
        timer: 2000,
        showConfirmButton: false
      });
      navigate(from, { replace: true });
    } catch (error) {
      setLoading(false);
      Swal.fire({
        icon: 'error',
        title: 'Login Failed',
        text: error.message || 'Invalid email or password'
      });
    }
  };

  const handleDemoFill = () => {
    setValue('email', demoEmail);
    setValue('password', demoPassword);
    Swal.fire({
      icon: 'info',
      title: 'Demo credentials filled',
      text: 'Use them to log in (requires demo user on the server).',
      timer: 1500,
      showConfirmButton: false
    });
  };

  const handleGoogleSignIn = async () => {
    try {
      await googleSignIn();
      Swal.fire({
        icon: 'success',
        title: 'Login Successful!',
        text: 'Welcome to ContestHub',
        timer: 2000,
        showConfirmButton: false
      });
      navigate(from, { replace: true });
    } catch (error) {
      setLoading(false);
      Swal.fire({
        icon: 'error',
        title: 'Login Failed',
        text: error.message
      });
    }
  };

  return (
    <AuthShell
      title="Log in"
      subtitle="Welcome back. Access your contests and submissions."
      accentColor="var(--color-accent)"
      illustration="https://images.unsplash.com/photo-1521737604893-d14cc237f11d?auto=format&fit=crop&w=1200&q=80"
      footer={(
        <p>
          Don't have an account?{' '}
          <Link to="/register" className="font-semibold text-black dark:text-white">Create one</Link>
        </p>
      )}
    >
      <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
        <div className="space-y-2">
          <label className="text-sm font-semibold text-gray-800" htmlFor="email">Email address</label>
          <input
            id="email"
            type="email"
            placeholder="name@email.com"
            className="input input-bordered w-full rounded-full h-12"
            {...register('email', { 
              required: 'Email is required',
              pattern: {
                value: /^[A-Z0-9._%+-]+@[A-Z0-9.-]+\.[A-Z]{2,}$/i,
                message: 'Invalid email address'
              }
            })}
          />
          {errors.email && (
            <span className="text-error text-sm">{errors.email.message}</span>
          )}
        </div>

        <div className="space-y-2">
          <label className="text-sm font-semibold text-gray-800" htmlFor="password">Password</label>
          <input
            id="password"
            type="password"
            placeholder="Password"
            className="input input-bordered w-full rounded-full h-12"
            {...register('password', { required: 'Password is required' })}
          />
          {errors.password && (
            <span className="text-error text-sm">{errors.password.message}</span>
          )}
        </div>

        <button type="submit" className="btn w-full rounded-full h-12 text-base" style={{ backgroundColor: 'var(--color-accent)', borderColor: 'var(--color-accent)', color: '#111835' }}>
          Log in
        </button>

        <div className="text-center text-sm text-gray-600">or sign in with</div>
        <div className="grid grid-cols-2 gap-3">
          <button
            type="button"
            onClick={handleGoogleSignIn}
            className="btn btn-outline h-12 rounded-full flex items-center justify-center gap-2"
          >
            <FaGoogle /> Google
          </button>
          <button
            type="button"
            onClick={handleDemoFill}
            className="btn btn-outline h-12 rounded-full flex items-center justify-center gap-2"
          >
            <FaUserShield /> Demo fill
          </button>
        </div>
      </form>
    </AuthShell>
  );
};

export default Login;
