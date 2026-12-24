
"use client";

import { useEffect, useRef, useState } from "react";
import {
  Elements,
  CardElement,
  useStripe,
  useElements,
} from "@stripe/react-stripe-js";
import { stripePromise } from "@/lib/stripe";
import { fetcher } from "@/lib/api";

function CheckoutForm({ appointmentId, onSuccess, onClose }) {
  const stripe = useStripe();
  const elements = useElements();

  const [clientSecret, setClientSecret] = useState("");
  const [loading, setLoading] = useState(true);
  const [paying, setPaying] = useState(false);
  const [error, setError] = useState("");

  const paymentStarted = useRef(false);
  const verified = useRef(false);

  useEffect(() => {
    let cancelled = false;

   
const createPaymentIntent = async () => {
  try {
    const data = await fetcher(
      `/appointments/${appointmentId}/create-payment-intent`,
      { method: "POST" }
    );

    if (cancelled) return;

    if (data.alreadyPaid) {
      onSuccess?.();
      return;
    }

    if (!data.clientSecret) {
      throw new Error("Payment initialization failed.");
    }

    setClientSecret(data.clientSecret);
  } catch (err) {
    if (!cancelled) {
      setError(err.message || "Unable to initialize payment.");
    }
  } finally {
    if (!cancelled) {
      setLoading(false);
    }
  }
};


    createPaymentIntent();

    return () => {
      cancelled = true;
    };
  }, [appointmentId]);

  const handlePayment = async (e) => {
    e.preventDefault();

    if (
      !stripe ||
      !elements ||
      !clientSecret ||
      paymentStarted.current ||
      verified.current
    ) {
      return;
    }

    const cardElement = elements.getElement(CardElement);

    if (!cardElement) {
      setError("Card information is missing.");
      return;
    }

    paymentStarted.current = true;

    try {
      setPaying(true);
      setError("");
console.log("STEP 1: Confirming card payment");
      const result = await stripe.confirmCardPayment(
        
        clientSecret,
        {
          payment_method: {
            card: cardElement,
          },
        }
      );

      if (result.error) {
        throw new Error(result.error.message);
      }

      if (result.paymentIntent?.status !== "succeeded") {
        throw new Error("Payment was not completed.");
      }

      const verification = await fetcher(
        `/appointments/${appointmentId}/verify-payment`,
        {
          method: "POST",
          body: JSON.stringify({
            paymentIntentId: result.paymentIntent.id,
          }),
        }
      );

      verified.current = true;
      onSuccess?.(verification);
    } catch (err) {
      setError(err.message || "Payment failed. Please try again.");
    } finally {
      setPaying(false);
      paymentStarted.current = false;
    }
  };

  if (loading) {
    return (
      <p className="py-6 text-center text-slate-500">
        Preparing payment...
      </p>
    );
  }

  return (
    <form onSubmit={handlePayment} className="space-y-5">
      {error && (
        <div className="rounded-lg bg-red-50 p-3 text-sm text-red-600">
          {error}
        </div>
      )}

      <div className="rounded-xl border border-slate-200 p-4">
        <label className="mb-3 block text-sm font-semibold text-slate-700">
          Card Information
        </label>

        <CardElement
          options={{
            hidePostalCode: true,
            style: {
              base: {
                fontSize: "16px",
                color: "#161C2D",
                "::placeholder": {
                  color: "#94A3B8",
                },
              },
              invalid: {
                color: "#DC2626",
              },
            },
          }}
        />
      </div>

      <button
        type="submit"
        disabled={!stripe || !clientSecret || paying || verified.current}
        className="w-full rounded-lg bg-[#396CF0] px-5 py-3 font-semibold text-white transition hover:bg-[#2E5BDB] disabled:cursor-not-allowed disabled:opacity-50"
      >
        {paying ? "Processing Payment..." : "Pay Now"}
      </button>

      <button
        type="button"
        onClick={onClose}
        disabled={paying}
        className="w-full rounded-lg border border-slate-200 px-5 py-3 font-semibold text-slate-600 hover:bg-slate-50"
      >
        Cancel
      </button>
    </form>
  );
}

export default function StripePayment({
  appointmentId,
  onSuccess,
  onClose,
}) {
  return (
    <Elements stripe={stripePromise}>
      <CheckoutForm
        appointmentId={appointmentId}
        onSuccess={onSuccess}
        onClose={onClose}
      />
    </Elements>
  );
}
