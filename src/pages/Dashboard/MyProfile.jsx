import { useForm } from 'react-hook-form';
import { useMutation, useQuery } from '@tanstack/react-query';
import { useAuth } from '../../contexts/AuthContext';
import axiosInstance from '../../utils/axiosInstance';
import uploadImageToImgBB from '../../utils/uploadImage';
import toast from 'react-hot-toast';
import { FaUser, FaUpload } from 'react-icons/fa';
import { PieChart, Pie, Cell, ResponsiveContainer, Legend, Tooltip } from 'recharts';
import { useState } from 'react';

const MyProfile = () => {
  const { user } = useAuth();
  const [photoUploading, setPhotoUploading] = useState(false);
  const { register, handleSubmit, formState: { errors }, setValue } = useForm({
    defaultValues: {
      displayName: user?.displayName || '',
      photoURL: user?.photoURL || '',
      phone: user?.phone || '',
      address: user?.address || '',
      bio: user?.bio || ''
    }
  });

  const updateMutation = useMutation({
    mutationFn: async (data) => {
      const response = await axiosInstance.put(`/users/profile/${user.uid}`, data);
      return response.data;
    },
    onSuccess: () => {
      toast.success('Profile updated successfully!');
    },
    onError: (error) => {
      toast.error(error.response?.data?.message || 'Failed to update profile');
    }
  });

  const handlePhotoUpload = async (e) => {
    const file = e.target.files?.[0];
    if (!file) return;
    setPhotoUploading(true);
    try {
      const url = await uploadImageToImgBB(file);
      setValue('photoURL', url);
      toast.success('Photo uploaded!');
    } catch (error) {
      toast.error('Failed to upload photo');
    } finally {
      setPhotoUploading(false);
    }
  };

  const { data: participations = [] } = useQuery({
    queryKey: ['participations', user?.uid],
    queryFn: async () => {
      const res = await axiosInstance.get(`/users/${user.uid}/participations`);
      return res.data;
    },
    enabled: !!user
  });

  const { data: wins = [] } = useQuery({
    queryKey: ['wins', user?.uid],
    queryFn: async () => {
      const res = await axiosInstance.get(`/users/${user.uid}/wins`);
      return res.data;
    },
    enabled: !!user
  });

  const winCount = wins.length;
  const participateCount = participations.length;
  const chartData = [
    { name: 'Won', value: winCount },
    { name: 'Participated', value: Math.max(participateCount - winCount, 0) }
  ];
  const COLORS = ['#22c55e', '#6366f1'];

  return (
    <div className="space-y-6">
      <div className="flex items-center gap-3 mb-6">
        <FaUser className="text-3xl text-blue-600 dark:text-blue-400" />
        <h2 className="text-3xl font-bold text-gray-900 dark:text-white">My Profile</h2>
      </div>

      <div className="bg-white dark:bg-gray-800 p-8 rounded-lg shadow-lg">
        <div className="flex flex-col md:flex-row gap-8">
          {/* Photo */}
          <div className="flex flex-col items-center">
            {user?.photoURL && (
              <img
                src={user.photoURL}
                alt={user.displayName}
                className="w-32 h-32 rounded-full object-cover border-4 border-primary mb-4"
              />
            )}
            <label className="btn btn-sm btn-outline gap-2 cursor-pointer mb-2">
              <FaUpload size={14} /> Upload New Photo
              <input
                type="file"
                accept="image/*"
                onChange={handlePhotoUpload}
                disabled={photoUploading}
                className="hidden"
              />
            </label>
            {photoUploading && <p className="text-xs text-info">Uploading...</p>}
            <p className="text-sm text-gray-600 dark:text-gray-400 text-center mt-2">
              Or update your photo URL in the form
            </p>
          </div>

          {/* Form */}
          <div className="flex-1">
            <form onSubmit={handleSubmit((data) => updateMutation.mutate(data))} className="space-y-4">
              <div>
                <label className="block text-sm font-bold text-gray-900 dark:text-white mb-2">Display Name</label>
                <input
                  {...register('displayName', { required: 'Name is required' })}
                  type="text"
                  className="input input-bordered w-full dark:bg-gray-700 dark:text-white"
                  placeholder="Your name"
                />
                {errors.displayName && <span className="text-error text-sm">{errors.displayName.message}</span>}
              </div>

              <div>
                <label className="block text-sm font-bold text-gray-900 dark:text-white mb-2">Photo URL</label>
                <input
                  {...register('photoURL')}
                  type="url"
                  className="input input-bordered w-full dark:bg-gray-700 dark:text-white"
                  placeholder="https://..."
                />
              </div>

              <div>
                <label className="block text-sm font-bold text-gray-900 dark:text-white mb-2">Phone</label>
                <input
                  {...register('phone')}
                  type="tel"
                  className="input input-bordered w-full dark:bg-gray-700 dark:text-white"
                  placeholder="+880..."
                />
              </div>

              <div>
                <label className="block text-sm font-bold text-gray-900 dark:text-white mb-2">Address</label>
                <input
                  {...register('address')}
                  type="text"
                  className="input input-bordered w-full dark:bg-gray-700 dark:text-white"
                  placeholder="Your address"
                />
              </div>

              <div>
                <label className="block text-sm font-bold text-gray-900 dark:text-white mb-2">Bio</label>
                <textarea
                  {...register('bio')}
                  className="textarea textarea-bordered w-full dark:bg-gray-700 dark:text-white"
                  placeholder="Tell us about yourself"
                  rows="4"
                ></textarea>
              </div>

              <button
                type="submit"
                disabled={updateMutation.isPending}
                className="btn btn-primary w-full"
              >
                {updateMutation.isPending ? (
                  <>
                    <span className="loading loading-spinner loading-sm"></span>
                    Updating...
                  </>
                ) : (
                  'Save Changes'
                )}
              </button>
            </form>
          </div>
        </div>
      </div>

      {/* Info Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <div className="bg-blue-50 dark:bg-blue-900/20 p-6 rounded-lg">
          <p className="text-sm text-gray-600 dark:text-gray-400 mb-1">Email</p>
          <p className="text-lg font-bold text-gray-900 dark:text-white">{user?.email}</p>
        </div>
        <div className="bg-purple-50 dark:bg-purple-900/20 p-6 rounded-lg">
          <p className="text-sm text-gray-600 dark:text-gray-400 mb-1">Role</p>
          <p className="text-lg font-bold text-gray-900 dark:text-white capitalize">{user?.role || 'User'}</p>
        </div>
        <div className="bg-emerald-50 dark:bg-emerald-900/20 p-6 rounded-lg">
          <p className="text-sm text-gray-600 dark:text-gray-400 mb-1">Win Percentage</p>
          <p className="text-lg font-bold text-gray-900 dark:text-white">
            {participateCount > 0 ? Math.round((winCount / participateCount) * 100) : 0}%
          </p>
        </div>
      </div>

      {/* Win Percentage Chart */}
      <div className="bg-white dark:bg-gray-800 p-6 rounded-lg shadow-lg">
        <h3 className="text-xl font-bold text-gray-900 dark:text-white mb-4">Win Percentage</h3>
        <div className="h-64 w-full" style={{ minWidth: 0 }}>
          <ResponsiveContainer width="100%" height="100%">
            <PieChart>
              <Pie
                data={chartData}
                dataKey="value"
                nameKey="name"
                innerRadius={50}
                outerRadius={80}
                paddingAngle={5}
              >
                {chartData.map((entry, index) => (
                  <Cell key={entry.name} fill={COLORS[index % COLORS.length]} />
                ))}
              </Pie>
              <Tooltip />
              <Legend />
            </PieChart>
          </ResponsiveContainer>
        </div>
      </div>
    </div>
  );
};

export default MyProfile;
 
