import { Elements } from "@stripe/react-stripe-js";
import { loadStripe } from "@stripe/stripe-js";
import { CheckoutPage } from "./CheckoutPage";

// Initialize Stripe in sandbox mode
// Replace with your actual publishable key
const stripePromise = loadStripe(
  // Vite exposes env vars on `import.meta.env` and requires the `VITE_` prefix
  // See .env.local for `VITE_STRIPE_PUBLISHABLE_KEY`
  import.meta.env.VITE_STRIPE_PUBLISHABLE_KEY || "pk_test_example"
);

interface CheckoutWrapperProps {
  amount?: number;
  productName?: string;
}

export const CheckoutPageWrapper = ({ 
  amount = 9999, 
  productName = "Premium Plan" 
}: CheckoutWrapperProps) => {
  return (
    <Elements stripe={stripePromise}>
      <CheckoutPage amount={amount} productName={productName} />
    </Elements>
  );
};

export default CheckoutPageWrapper;
