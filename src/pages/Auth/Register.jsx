import { useForm } from 'react-hook-form';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../../contexts/AuthContext';
import { FaGoogle, FaUpload, FaUserShield } from 'react-icons/fa';
import Swal from 'sweetalert2';
import AuthShell from '../../components/AuthShell';
import uploadImageToCloudinary from '../../utils/uploadImage';
import { useState } from 'react';

const Register = () => {
  const { register, handleSubmit, formState: { errors }, watch, setValue } = useForm();
  const { registerUser, googleSignIn, setLoading } = useAuth();
  const navigate = useNavigate();
  const [photoUploading, setPhotoUploading] = useState(false);
  const photoURL = watch('photoURL');
  const password = watch('password');
  const demoEmail = import.meta.env.VITE_DEMO_EMAIL || 'demo@contesthub.com';
  const demoPassword = import.meta.env.VITE_DEMO_PASSWORD || 'demo1234';

  const handlePhotoUpload = async (e) => {
    const file = e.target.files?.[0];
    if (!file) return;
    setPhotoUploading(true);
    try {
      const url = await uploadImageToCloudinary(file);
      document.querySelector('input[name="photoURL"]').value = url;
      setValue('photoURL', url);
    } catch (error) {
      Swal.fire({
        icon: 'error',
        title: 'Upload Failed',
        text: 'Failed to upload photo'
      });
    } finally {
      setPhotoUploading(false);
    }
  };

  const handleDemoFill = () => {
    setValue('name', 'Demo User');
    setValue('email', demoEmail);
    setValue('photoURL', photoURL || 'https://images.unsplash.com/photo-1524504388940-b1c1722653e1?auto=format&fit=crop&w=400&q=60');
    setValue('password', demoPassword);
    Swal.fire({
      icon: 'info',
      title: 'Demo data filled',
      text: 'Use the demo credentials to sign up (requires demo user on the server).',
      timer: 1500,
      showConfirmButton: false
    });
  };

  const onSubmit = async (data) => {
    try {
      await registerUser(data.email, data.password, data.name, data.photoURL);
      Swal.fire({
        icon: 'success',
        title: 'Registration Successful!',
        text: 'Welcome to ContestHub',
        timer: 2000,
        showConfirmButton: false
      });
      navigate('/');
    } catch (error) {
      setLoading(false);
      Swal.fire({
        icon: 'error',
        title: 'Registration Failed',
        text: error.message
      });
    }
  };

  const handleGoogleSignIn = async () => {
    try {
      await googleSignIn();
      Swal.fire({
        icon: 'success',
        title: 'Registration Successful!',
        text: 'Welcome to ContestHub',
        timer: 2000,
        showConfirmButton: false
      });
      navigate('/');
    } catch (error) {
      setLoading(false);
      Swal.fire({
        icon: 'error',
        title: 'Registration Failed',
        text: error.message
      });
    }
  };

  return (
    <AuthShell
      title="Create account"
      subtitle="Join the arena, launch contests, and grow your skills."
      accentColor="var(--color-accent)"
      illustration="https://images.unsplash.com/photo-1521737604893-d14cc237f11d?auto=format&fit=crop&w=1200&q=80"
      footer={(
        <p>
          Already have an account?{' '}
          <Link to="/login" className="font-semibold text-black dark:text-white">Log in</Link>
        </p>
      )}
    >
      <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
        <div className="space-y-2">
          <label className="text-sm font-semibold text-gray-800" htmlFor="name">Full name</label>
          <input
            id="name"
            type="text"
            placeholder="Your name"
            className="input input-bordered w-full rounded-full h-12"
            {...register('name', { required: 'Name is required' })}
          />
          {errors.name && (
            <span className="text-error text-sm">{errors.name.message}</span>
          )}
        </div>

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
          <label className="text-sm font-semibold text-gray-800" htmlFor="photoURL">Photo URL</label>
          <div className="space-y-2">
            <input
              id="photoURL"
              type="url"
              placeholder="https://..."
              className="input input-bordered w-full rounded-full h-12"
              {...register('photoURL', { required: 'Photo URL is required' })}
            />
            <div className="text-center text-xs text-gray-500">or</div>
            <label className="btn btn-sm btn-outline w-full gap-2 cursor-pointer rounded-full">
              <FaUpload size={14} /> Upload Photo
              <input
                type="file"
                accept="image/*"
                onChange={handlePhotoUpload}
                disabled={photoUploading}
                className="hidden"
              />
            </label>
            {photoUploading && <p className="text-xs text-info text-center">Uploading...</p>}
          </div>
          {errors.photoURL && (
            <span className="text-error text-sm">{errors.photoURL.message}</span>
          )}
        </div>

        <div className="space-y-2">
          <label className="text-sm font-semibold text-gray-800" htmlFor="password">Password</label>
          <input
            id="password"
            type="password"
            placeholder="Password"
            className="input input-bordered w-full rounded-full h-12"
            {...register('password', {
              required: 'Password is required',
              minLength: {
                value: 6,
                message: 'Password must be at least 6 characters'
              }
            })}
          />
          {errors.password && (
            <span className="text-error text-sm">{errors.password.message}</span>
          )}
        </div>

        <button type="submit" className="btn w-full rounded-full h-12 text-base" style={{ backgroundColor: 'var(--color-accent)', borderColor: 'var(--color-accent)', color: '#111835' }}>
          Create account
        </button>

        <div className="text-center text-sm text-gray-600">or sign up with</div>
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

export default Register;
