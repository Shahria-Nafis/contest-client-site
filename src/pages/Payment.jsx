import { useEffect, useState } from 'react';
import { useParams, useNavigate, Link } from 'react-router-dom';
import { useQuery, useMutation } from '@tanstack/react-query';
import { loadStripe } from '@stripe/stripe-js';
import { Elements, PaymentElement, useStripe, useElements } from '@stripe/react-stripe-js';
import axiosInstance from '../utils/axiosInstance';
import toast from 'react-hot-toast';

const publishableKey = import.meta.env.VITE_STRIPE_PUBLISHABLE_KEY || '';
const stripePromise = publishableKey ? loadStripe(publishableKey) : null;

const PaymentFormStripe = ({ contestId }) => {
  const stripe = useStripe();
  const elements = useElements();
  const navigate = useNavigate();

  const registerMutation = useMutation({
    mutationFn: async () => {
      const res = await axiosInstance.post(`/contests/${contestId}/register`);
      return res.data;
    },
    onSuccess: () => {
      toast.success('Payment successful! You are registered.');
      navigate(`/contest/${contestId}`, { replace: true });
    },
    onError: (error) => {
      toast.error(error.response?.data?.message || 'Registration failed after payment');
    }
  });

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!stripe || !elements) return;

    const { error, paymentIntent } = await stripe.confirmPayment({
      elements,
      confirmParams: { return_url: `${window.location.origin}/contest/${contestId}` },
      redirect: 'if_required'
    });

    if (error) {
      toast.error(error.message || 'Payment failed');
      return;
    }

    if (paymentIntent && paymentIntent.status === 'succeeded') {
      registerMutation.mutate();
    } else {
      toast.error('Payment did not complete.');
    }
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      <PaymentElement options={{ layout: 'tabs' }} />
      <button
        type="submit"
        disabled={!stripe || !elements || registerMutation.isPending}
        className="btn btn-primary w-full"
      >
        {registerMutation.isPending ? 'Processing...' : 'Pay & Register'}
      </button>
    </form>
  );
};

const PaymentFormDemo = ({ contestId }) => {
  const navigate = useNavigate();

  const registerMutation = useMutation({
    mutationFn: async () => {
      const res = await axiosInstance.post(`/contests/${contestId}/register`);
      return res.data;
    },
    onSuccess: () => {
      toast.success('Registered.');
      navigate(`/contest/${contestId}`, { replace: true });
    },
    onError: (error) => {
      toast.error(error.response?.data?.message || 'Registration failed');
    }
  });

  const handleSubmit = async (e) => {
    e.preventDefault();
    registerMutation.mutate();
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      <button
        type="submit"
        disabled={registerMutation.isPending}
        className="btn btn-primary w-full"
      >
        {registerMutation.isPending ? 'Registering...' : 'Register'}
      </button>
    </form>
  );
};

const Payment = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const [clientSecret, setClientSecret] = useState('');
  const [demoMode, setDemoMode] = useState(false);

  const { data: contest, isLoading: contestLoading, isError } = useQuery({
    queryKey: ['contest', id],
    queryFn: async () => {
      const res = await axiosInstance.get(`/contests/${id}`);
      return res.data;
    }
  });

  const intentMutation = useMutation({
    mutationFn: async () => {
      const res = await axiosInstance.post('/payments/create-intent', { contestId: id });
      return res.data;
    },
    retry: false,
    onSuccess: (data) => {
      setClientSecret(data.clientSecret);
      if (data.clientSecret === 'mock_client_secret_demo_mode' || !publishableKey) {
        setDemoMode(true);
      }
    },
    onError: (error) => {
      toast.error(error.response?.data?.message || 'Unable to start payment');
      navigate(`/contest/${id}`);
    }
  });

  useEffect(() => {
    if (contest && !clientSecret) {
      intentMutation.mutate();
    }
  }, [contest, clientSecret]);

  if (contestLoading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <span className="loading loading-spinner loading-lg"></span>
      </div>
    );
  }

  if (isError || !contest?._id) {
    return (
      <div className="min-h-screen flex flex-col items-center justify-center space-y-4">
        <p className="text-xl font-semibold">Contest not found.</p>
        <Link to="/all-contests" className="btn btn-primary">Back to contests</Link>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-base-100">
      <div className="max-w-3xl mx-auto px-4 py-10 space-y-8">
        <div className="bg-primary text-white p-6 rounded-2xl shadow">
          <p className="uppercase text-xs tracking-[0.2em] mb-2">Secure checkout</p>
          <h1 className="text-3xl font-bold">Pay & Register</h1>
          <p className="mt-2 text-white/80">Complete payment to join this contest.</p>
        </div>

        <div className="bg-white dark:bg-gray-900 border border-base-300 rounded-2xl p-6 shadow space-y-4">
          <div className="flex justify-between items-center">
            <div>
              <h2 className="text-xl font-bold text-gray-900 dark:text-white">{contest.name}</h2>
              <p className="text-gray-600 dark:text-gray-400">{contest.contestType}</p>
            </div>
            <div className="text-right">
              <p className="text-sm text-gray-600 dark:text-gray-400">Entry Fee</p>
              <p className="text-3xl font-bold text-primary">৳ {contest.price}</p>
            </div>
          </div>

          {clientSecret ? (
            demoMode ? (
              <PaymentFormDemo contestId={id} />
            ) : (
              stripePromise ? (
                <Elements stripe={stripePromise} options={{ clientSecret }}>
                  <PaymentFormStripe contestId={id} />
                </Elements>
              ) : (
                <div className="flex flex-col gap-3">
                  <p className="text-sm text-warning">Stripe key missing. Using demo mode.</p>
                  <PaymentFormDemo contestId={id} />
                </div>
              )
            )
          ) : (
            <div className="flex items-center gap-3 text-gray-600 dark:text-gray-300">
              <span className="loading loading-spinner loading-sm"></span>
              Initializing payment...
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default Payment;
