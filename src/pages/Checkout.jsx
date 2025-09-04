import React, { useEffect } from 'react';
import mixpanel from "mixpanel-browser";

function Checkout() {
  useEffect(() => {
    mixpanel.track("Form Submitted", {
      form_name: "Checkout Form",
      submission_status: "Success",
    });

    // Tracking for Item Purchased event
    mixpanel.track("Item Purchased", {
      item_id: "SKU-12345", // Example item ID
      item_price: 49.99,    // Example item price
      currency: "USD",      // Example currency
    });
  }, []);

  // New function to simulate a payment failure and track it
  const handlePaymentFailure = () => {
    // In a real scenario, failure_reason and payment_method would come from the payment gateway's response
    const failureReason = "Insufficient Funds"; // Example reason
    const paymentMethod = "Credit Card";       // Example method

    mixpanel.track("Payment Failed", {
      failure_reason: failureReason,
      payment_method: paymentMethod,
    });
  };

  return (
    <div>
      <h2 className="text-2xl font-bold mb-4">Checkout</h2>
      <p>Checkout process coming soon...</p>
      {/* Add a button to simulate payment failure for demonstration */}
      <button
        onClick={handlePaymentFailure}
        className="mt-4 px-4 py-2 bg-red-500 text-white rounded hover:bg-red-600"
      >
        Simulate Payment Failure
      </button>
    </div>
  );
}
export default Checkout;