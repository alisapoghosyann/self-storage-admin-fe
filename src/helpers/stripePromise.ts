import { type Stripe, loadStripe } from '@stripe/stripe-js';
import { toast } from 'react-toastify';

let stripePromise: Promise<Stripe | null>;
function stripeClient() {
  const STRIPE_PUBLISHABLE_KEY = process.env.NEXT_PUBLIC_STRIPE_PUBLISHABLE_KEY;
  if (!STRIPE_PUBLISHABLE_KEY) {
    toast.error('Stripe publishable key is not defined');
    return Promise.resolve(null);
  }
  if (!stripePromise) {
    stripePromise = loadStripe(STRIPE_PUBLISHABLE_KEY);
  }
  return stripePromise;
}
export default stripeClient;
