import React from 'react';
import { useForm, Controller } from 'react-hook-form';
import { useMutation } from '@tanstack/react-query';
import { useAuth } from '../../contexts/AuthContext';
import axiosInstance from '../../utils/axiosInstance';
import uploadImageToImgBB from '../../utils/uploadImage';
import toast from 'react-hot-toast';
import { useNavigate } from 'react-router-dom';
import DatePicker from 'react-datepicker';
import { FaUpload } from 'react-icons/fa';
import 'react-datepicker/dist/react-datepicker.css';

const AddContest = () => {
  const { user } = useAuth();
  const navigate = useNavigate();
  const [imageUploading, setImageUploading] = React.useState(false);
  const { control, register, handleSubmit, formState: { errors }, reset, setValue } = useForm({
    defaultValues: {
      name: '',
      description: '',
      contestType: 'design',
      image: '',
      taskInstruction: '',
      price: 0,
      prizeMoney: 0,
      deadline: new Date()
    }
  });

  const createMutation = useMutation({
    mutationFn: async (data) => {
      const response = await axiosInstance.post('/contests', {
        ...data,
        deadline: new Date(data.deadline).toISOString()
      });
      return response.data;
    },
    onSuccess: () => {
      toast.success('Contest created successfully!');
      reset();
      setTimeout(() => navigate('/dashboard/creator/my-contests'), 1500);
    },
    onError: (error) => {
      toast.error(error.response?.data?.message || 'Failed to create contest');
    }
  });

  const handleImageUpload = async (e) => {
    const file = e.target.files?.[0];
    if (!file) return;
    setImageUploading(true);
    try {
      const url = await uploadImageToImgBB(file);
      setValue('image', url);
      toast.success('Image uploaded!');
    } catch (error) {
      toast.error('Failed to upload image');
    } finally {
      setImageUploading(false);
    }
  };

  const onSubmit = (data) => {
    createMutation.mutate(data);
  };

  return (
    <div className="min-h-screen bg-base-100 py-8 px-4">
      <div className="max-w-2xl mx-auto">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-gray-900 dark:text-white">Create New Contest</h1>
          <p className="text-gray-600 dark:text-gray-400 mt-2">Set up a new contest and engage your community</p>
        </div>

        {/* Form Card */}
        <div className="bg-white dark:bg-gray-800 rounded-lg shadow-lg p-8 border border-gray-200 dark:border-gray-700">
          <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
            {/* Contest Name */}
            <div>
              <label className="block text-sm font-bold text-gray-900 dark:text-white mb-2">
                Contest Name
              </label>
              <input
                {...register('name', { required: 'Contest name is required' })}
                type="text"
                placeholder="Enter contest name"
                className="input input-bordered w-full dark:bg-gray-700 dark:text-white"
              />
              {errors.name && <span className="text-error text-sm">{errors.name.message}</span>}
            </div>

            {/* Description */}
            <div>
              <label className="block text-sm font-bold text-gray-900 dark:text-white mb-2">
                Description
              </label>
              <textarea
                {...register('description', { required: 'Description is required' })}
                placeholder="Describe your contest"
                className="textarea textarea-bordered w-full dark:bg-gray-700 dark:text-white h-24"
              ></textarea>
              {errors.description && <span className="text-error text-sm">{errors.description.message}</span>}
            </div>

            {/* Contest Type & Image */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div>
                <label className="block text-sm font-bold text-gray-900 dark:text-white mb-2">
                  Contest Type
                </label>
                <select
                  {...register('contestType')}
                  className="select select-bordered w-full dark:bg-gray-700 dark:text-white"
                >
                  <option value="design">Design</option>
                  <option value="development">Development</option>
                  <option value="photography">Photography</option>
                  <option value="writing">Writing</option>
                  <option value="music">Music</option>
                  <option value="other">Other</option>
                </select>
              </div>

              <div>
                <label className="block text-sm font-bold text-gray-900 dark:text-white mb-2">
                  Contest Image
                </label>
                <div className="space-y-3">
                  <input
                    {...register('image', { required: 'Image URL is required' })}
                    type="url"
                    placeholder="https://..."
                    className="input input-bordered w-full dark:bg-gray-700 dark:text-white"
                  />
                  <div className="divider my-2">or</div>
                  <label className="btn btn-sm btn-outline w-full gap-2 cursor-pointer">
                    <FaUpload /> Upload Image
                    <input
                      type="file"
                      accept="image/*"
                      onChange={handleImageUpload}
                      disabled={imageUploading}
                      className="hidden"
                    />
                  </label>
                  {imageUploading && <p className="text-sm text-info">Uploading...</p>}
                </div>
                {errors.image && <span className="text-error text-sm">{errors.image.message}</span>}
              </div>
            </div>

            {/* Task Instruction */}
            <div>
              <label className="block text-sm font-bold text-gray-900 dark:text-white mb-2">
                Task Instruction
              </label>
              <textarea
                {...register('taskInstruction', { required: 'Task instruction is required' })}
                placeholder="Provide detailed instructions for participants"
                className="textarea textarea-bordered w-full dark:bg-gray-700 dark:text-white h-24"
              ></textarea>
              {errors.taskInstruction && <span className="text-error text-sm">{errors.taskInstruction.message}</span>}
            </div>

            {/* Price, Prize Money & Deadline */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              <div>
                <label className="block text-sm font-bold text-gray-900 dark:text-white mb-2">
                  Entry Price (৳)
                </label>
                <input
                  {...register('price', { required: 'Price is required', min: 0 })}
                  type="number"
                  min="0"
                  placeholder="0"
                  className="input input-bordered w-full dark:bg-gray-700 dark:text-white"
                />
                {errors.price && <span className="text-error text-sm">{errors.price.message}</span>}
              </div>

              <div>
                <label className="block text-sm font-bold text-gray-900 dark:text-white mb-2">
                  Prize Money (৳)
                </label>
                <input
                  {...register('prizeMoney', { required: 'Prize money is required', min: 0 })}
                  type="number"
                  min="0"
                  placeholder="0"
                  className="input input-bordered w-full dark:bg-gray-700 dark:text-white"
                />
                {errors.prizeMoney && <span className="text-error text-sm">{errors.prizeMoney.message}</span>}
              </div>

              <div>
                <label className="block text-sm font-bold text-gray-900 dark:text-white mb-2">
                  Deadline
                </label>
                <Controller
                  control={control}
                  name="deadline"
                  render={({ field }) => (
                    <DatePicker
                      selected={field.value}
                      onChange={(date) => field.onChange(date)}
                      showTimeSelect
                      dateFormat="yyyy-MM-dd HH:mm"
                      minDate={new Date()}
                      className="input input-bordered w-full dark:bg-gray-700 dark:text-white"
                    />
                  )}
                />
              </div>
            </div>

            {/* Buttons */}
            <div className="flex gap-4 pt-4">
              <button
                type="submit"
                disabled={createMutation.isPending}
                className="btn btn-primary flex-1"
              >
                {createMutation.isPending ? (
                  <>
                    <span className="loading loading-spinner loading-sm"></span>
                    Creating...
                  </>
                ) : (
                  'Create Contest'
                )}
              </button>
              <button
                type="button"
                onClick={() => navigate('/dashboard/creator/my-contests')}
                className="btn btn-ghost flex-1"
              >
                Cancel
              </button>
            </div>
          </form>
        </div>

        {/* Help Text */}
        <div className="mt-8 p-6 bg-info/10 border border-info rounded-lg">
          <h3 className="font-bold text-info mb-2">💡 Tips for Creating a Contest</h3>
          <ul className="text-sm text-gray-600 dark:text-gray-400 space-y-1">
            <li>• Use a clear, descriptive contest name</li>
            <li>• Provide detailed task instructions for participants</li>
            <li>• Set a reasonable entry price and prize money</li>
            <li>• Choose a deadline that gives participants enough time</li>
          </ul>
        </div>
      </div>
    </div>
  );
};

export default AddContest;
