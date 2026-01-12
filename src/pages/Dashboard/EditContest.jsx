import { useParams, useNavigate } from 'react-router-dom';
import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { useForm } from 'react-hook-form';
import axiosInstance from '../../utils/axiosInstance';
import uploadImageToImgBB from '../../utils/uploadImage';
import DatePicker from 'react-datepicker';
import 'react-datepicker/dist/react-datepicker.css';
import { useState, useEffect } from 'react';
import toast from 'react-hot-toast';
import { FaUpload } from 'react-icons/fa';

const EditContest = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const queryClient = useQueryClient();
  const { register, handleSubmit, formState: { errors }, setValue } = useForm();
  const [deadline, setDeadline] = useState(new Date());
  const [imageUploading, setImageUploading] = useState(false);

  const { data: contest, isLoading } = useQuery({
    queryKey: ['contest', id],
    queryFn: async () => {
      const response = await axiosInstance.get(`/contests/${id}`);
      return response.data;
    }
  });

  useEffect(() => {
    if (contest) {
      setValue('name', contest.name);
      setValue('image', contest.image);
      setValue('description', contest.description);
      setValue('price', contest.price);
      setValue('prizeMoney', contest.prizeMoney);
      setValue('taskInstruction', contest.taskInstruction);
      setValue('contestType', contest.contestType);
      setDeadline(new Date(contest.deadline));
    }
  }, [contest, setValue]);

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

  const updateMutation = useMutation({
    mutationFn: async (data) => {
      const response = await axiosInstance.put(`/contests/${id}`, {
        ...data,
        deadline: new Date(data.deadline || deadline).toISOString()
      });
      return response.data;
    },
    onSuccess: () => {
      queryClient.invalidateQueries(['contest', id]);
      queryClient.invalidateQueries(['creatorContests']);
      toast.success('Contest updated');
      navigate('/dashboard/creator/my-contests');
    },
    onError: (error) => {
      toast.error(error.response?.data?.message || 'Update failed');
    }
  });

  const onSubmit = (data) => {
    updateMutation.mutate({ ...data, deadline });
  };

  const contestTypes = [
    'Image Design',
    'Article Writing',
    'Marketing Strategy',
    'Digital Advertisement',
    'Gaming Review',
    'Book Review',
    'Business Idea',
    'Movie Review'
  ];

  if (isLoading) {
    return (
      <div className="flex justify-center py-12">
        <span className="loading loading-spinner loading-lg text-accent"></span>
      </div>
    );
  }

  if (contest?.status !== 'pending') {
    return (
      <div className="alert alert-warning rounded-2xl border border-amber-200/60 bg-amber-50 text-amber-900">
        <span>You can only edit contests that are pending approval.</span>
      </div>
    );
  }

  return (
    <div className="space-y-8">
      <div className="rounded-3xl bg-primary p-6 md:p-8 shadow-xl text-white">
        <p className="uppercase tracking-[0.2em] text-sm opacity-80">Creator Hub</p>
        <h1 className="text-3xl md:text-4xl font-black">Edit Contest</h1>
        <p className="opacity-90 mt-2">Adjust details before approval goes live.</p>
      </div>

      <div className="rounded-3xl border border-base-300 bg-base-100 shadow-xl max-w-3xl">
        <div className="p-6 md:p-8 space-y-6">
          <form onSubmit={handleSubmit(onSubmit)} className="space-y-5">
            <div className="form-control">
              <label className="label">
                <span className="label-text">Contest Name *</span>
              </label>
              <input
                type="text"
                placeholder="Enter contest name"
                className="input input-bordered bg-white"
                {...register('name', { required: 'Contest name is required' })}
              />
              {errors.name && (
                <span className="text-red-500 text-sm mt-1">{errors.name.message}</span>
              )}
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="form-control">
                <label className="label">
                  <span className="label-text">Image URL *</span>
                </label>
                <div className="space-y-2">
                  <input
                    type="url"
                    placeholder="Contest image URL"
                    className="input input-bordered bg-white"
                    {...register('image', { required: 'Image URL is required' })}
                  />
                  <div className="divider my-2">or</div>
                  <label className="btn btn-sm btn-outline w-full gap-2 cursor-pointer">
                    <FaUpload size={14} /> Upload Image
                    <input
                      type="file"
                      accept="image/*"
                      onChange={handleImageUpload}
                      disabled={imageUploading}
                      className="hidden"
                    />
                  </label>
                  {imageUploading && <p className="text-xs text-info">Uploading...</p>}
                </div>
                {errors.image && (
                  <span className="text-red-500 text-sm mt-1">{errors.image.message}</span>
                )}
              </div>

              <div className="form-control">
                <label className="label">
                  <span className="label-text">Contest Type *</span>
                </label>
                <select
                  className="select select-bordered bg-white"
                  {...register('contestType', { required: 'Contest type is required' })}
                >
                  <option value="">Select type...</option>
                  {contestTypes.map((type) => (
                    <option key={type} value={type}>
                      {type}
                    </option>
                  ))}
                </select>
                {errors.contestType && (
                  <span className="text-red-500 text-sm mt-1">{errors.contestType.message}</span>
                )}
              </div>
            </div>

            <div className="form-control">
              <label className="label">
                <span className="label-text">Description *</span>
              </label>
              <textarea
                placeholder="Describe your contest..."
                className="textarea textarea-bordered h-24 bg-white"
                {...register('description', { required: 'Description is required' })}
              ></textarea>
              {errors.description && (
                <span className="text-red-500 text-sm mt-1">{errors.description.message}</span>
              )}
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="form-control">
                <label className="label">
                  <span className="label-text">Entry Fee ($) *</span>
                </label>
                <input
                  type="number"
                  placeholder="0"
                  step="0.01"
                  className="input input-bordered bg-white"
                  {...register('price', {
                    required: 'Entry fee is required',
                    min: { value: 0, message: 'Price must be positive' }
                  })}
                />
                {errors.price && (
                  <span className="text-red-500 text-sm mt-1">{errors.price.message}</span>
                )}
              </div>

              <div className="form-control">
                <label className="label">
                  <span className="label-text">Prize Money ($) *</span>
                </label>
                <input
                  type="number"
                  placeholder="0"
                  step="0.01"
                  className="input input-bordered bg-white"
                  {...register('prizeMoney', {
                    required: 'Prize money is required',
                    min: { value: 0, message: 'Prize must be positive' }
                  })}
                />
                {errors.prizeMoney && (
                  <span className="text-red-500 text-sm mt-1">{errors.prizeMoney.message}</span>
                )}
              </div>
            </div>

            <div className="form-control">
              <label className="label">
                <span className="label-text">Task Instructions *</span>
              </label>
              <textarea
                placeholder="Detailed instructions for participants..."
                className="textarea textarea-bordered h-32 bg-white"
                {...register('taskInstruction', { required: 'Task instructions are required' })}
              ></textarea>
              {errors.taskInstruction && (
                <span className="text-red-500 text-sm mt-1">{errors.taskInstruction.message}</span>
              )}
            </div>

            <div className="form-control">
              <label className="label">
                <span className="label-text">Deadline *</span>
              </label>
              <DatePicker
                selected={deadline}
                onChange={(date) => setDeadline(date)}
                minDate={new Date()}
                showTimeSelect
                dateFormat="Pp"
                className="input input-bordered w-full bg-white"
              />
            </div>

            <div className="flex gap-4 pt-2">
              <button
                type="submit"
                className="btn btn-accent flex-1"
                disabled={updateMutation.isPending}
              >
                {updateMutation.isPending ? 'Updating...' : 'Update Contest'}
              </button>
              <button
                type="button"
                onClick={() => navigate('/dashboard/creator/my-contests')}
                className="btn btn-neutral"
              >
                Cancel
              </button>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
};

export default EditContest;
