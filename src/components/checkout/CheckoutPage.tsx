import { useState } from "react";
import { CardElement, useStripe, useElements } from "@stripe/react-stripe-js";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Alert, AlertDescription } from "@/components/ui/alert";
import { AlertCircle, CheckCircle2 } from "lucide-react";

interface CheckoutPageProps {
  amount?: number;
  productName?: string;
}

export const CheckoutPage = ({ 
  amount = 9999, 
  productName = "Premium Plan" 
}: CheckoutPageProps) => {
  const stripe = useStripe();
  const elements = useElements();
  
  const [email, setEmail] = useState("");
  const [name, setName] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [success, setSuccess] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!stripe || !elements) {
      setError("Stripe is not initialized");
      return;
    }

    if (!email || !name) {
      setError("Please fill in all fields");
      return;
    }

    setLoading(true);
    setError(null);

    try {
      const cardElement = elements.getElement(CardElement);
      
      if (!cardElement) {
        setError("Card element not found");
        setLoading(false);
        return;
      }

      // Create payment method
      const { paymentMethod, error: methodError } = await stripe.createPaymentMethod({
        type: "card",
        card: cardElement,
        billing_details: {
          email,
          name,
        },
      });

      if (methodError) {
        setError(methodError.message || "Failed to create payment method");
        setLoading(false);
        return;
      }

      // In a real app, you would send the paymentMethod.id to your backend
      // to create a PaymentIntent and complete the charge
      // For demo purposes, we'll just show success
      
      console.log("Payment Method Created:", paymentMethod);
      
      // Simulate API call delay
      await new Promise(resolve => setTimeout(resolve, 1000));
      
      setSuccess(true);
      setEmail("");
      setName("");
      
      // Reset form after 3 seconds
      setTimeout(() => {
        setSuccess(false);
        elements.getElement(CardElement)?.clear();
      }, 3000);
      
    } catch (err) {
      setError(err instanceof Error ? err.message : "An error occurred");
    } finally {
      setLoading(false);
    }
  };

  const displayAmount = (amount / 100).toFixed(2);

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 to-slate-100 p-4 sm:p-8">
      <div className="max-w-md mx-auto">
        <Card className="shadow-lg border-slate-200">
          <CardHeader className="space-y-2">
            <CardTitle className="text-2xl">Complete Purchase</CardTitle>
            <CardDescription>
              Subscribe to {productName}
            </CardDescription>
          </CardHeader>
          
          <CardContent className="space-y-6">
            {/* Product Summary */}
            <div className="bg-slate-50 p-4 rounded-lg border border-slate-200">
              <div className="flex justify-between items-center mb-2">
                <span className="text-slate-600">{productName}</span>
                <span className="font-semibold text-lg">${displayAmount}</span>
              </div>
              <p className="text-xs text-slate-500">Sandbox Mode - Test Payment</p>
            </div>

            {/* Success Message */}
            {success && (
              <Alert className="bg-green-50 border-green-200">
                <CheckCircle2 className="h-4 w-4 text-green-600" />
                <AlertDescription className="text-green-800">
                  Payment processed successfully! This is a test payment.
                </AlertDescription>
              </Alert>
            )}

            {/* Error Message */}
            {error && (
              <Alert variant="destructive">
                <AlertCircle className="h-4 w-4" />
                <AlertDescription>{error}</AlertDescription>
              </Alert>
            )}

            {/* Checkout Form */}
            <form onSubmit={handleSubmit} className="space-y-4">
              {/* Email */}
              <div className="space-y-2">
                <label className="text-sm font-medium text-slate-700">
                  Email
                </label>
                <Input
                  type="email"
                  placeholder="john@example.com"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  disabled={loading}
                  required
                  className="border-slate-300"
                />
              </div>

              {/* Full Name */}
              <div className="space-y-2">
                <label className="text-sm font-medium text-slate-700">
                  Full Name
                </label>
                <Input
                  type="text"
                  placeholder="John Doe"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  disabled={loading}
                  required
                  className="border-slate-300"
                />
              </div>

              {/* Card Details */}
              <div className="space-y-2">
                <label className="text-sm font-medium text-slate-700">
                  Card Details
                </label>
                <div className="p-4 border border-slate-300 rounded-lg bg-white">
                  <CardElement
                    options={{
                      style: {
                        base: {
                          fontSize: "16px",
                          color: "#1e293b",
                          "::placeholder": {
                            color: "#cbd5e1",
                          },
                        },
                        invalid: {
                          color: "#ef4444",
                        },
                      },
                    }}
                  />
                </div>
              </div>

              {/* Test Card Notice */}
              <div className="bg-blue-50 border border-blue-200 rounded-lg p-3">
                <p className="text-xs text-blue-900">
                  <strong>Sandbox Mode:</strong> Use test card <code className="bg-blue-100 px-2 py-1 rounded">4242 4242 4242 4242</code>, any future date, and any 3-digit CVC.
                </p>
              </div>

              {/* Submit Button */}
              <Button
                type="submit"
                disabled={loading || !stripe || success}
                className="w-full h-11 bg-blue-600 hover:bg-blue-700 text-white font-medium"
              >
                {loading ? (
                  <span className="flex items-center gap-2">
                    <span className="h-4 w-4 border-2 border-white border-t-transparent rounded-full animate-spin" />
                    Processing...
                  </span>
                ) : success ? (
                  "✓ Payment Successful"
                ) : (
                  `Pay $${displayAmount}`
                )}
              </Button>

              {/* Terms */}
              <p className="text-xs text-center text-slate-500">
                By clicking Pay, you agree to our Terms of Service
              </p>
            </form>
          </CardContent>
        </Card>

        {/* Footer Info */}
        <div className="mt-6 text-center text-sm text-slate-600">
          <p>🔒 Secure payment powered by Stripe</p>
        </div>
      </div>
    </div>
  );
};

export default CheckoutPage;
