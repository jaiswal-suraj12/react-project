import React, { useState, useEffect } from "react";
import { loadStripe } from "@stripe/stripe-js";
import { Elements } from "@stripe/react-stripe-js";
import PaymentForm from "./PaymentForm";

// Replace with your Stripe public key
const stripePromise = loadStripe("YOUR_STRIPE_PUBLIC_KEY");

const StripePayment = () => {
  const [clientSecret, setClientSecret] = useState(null);

  useEffect(() => {
    // Fetch client secret from your backend
    fetch("http://localhost:3000/create-payment-intent", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ items: [{ id: 1, name: "momos", amount: 40.00 }] }),
    })
      .then(res => res.json())
      .then(data => setClientSecret(data.clientSecret));
  }, []);

  const options = { clientSecret, theme: "stripe" };

  return (
    clientSecret && (
      <Elements stripe={stripePromise} options={options}>
        <PaymentForm/>
      </Elements>
    )
  );
};


export default StripePayment;