import React, { useState } from "react";
import Payment from './Payment';
// Sample icons (replace with SVG imports or <img> tags as needed)
const icons = {
  card: <img src="/card.jpeg"  alt=" " style={{width:50, height:55}}/>,
  upi: <img src="/upi.jpeg "  alt=" " style={{width:50, height:55}}    />,
  wallet:  <img src="/wallet.jpeg" alt=" " style={{width:55, height:55}}   />,
  paypal:  <img src="/paypal.jpeg" alt=" " style={{width:50, height:55}}/>,
  cod:  <img src="/cod.jpeg " alt=" " style={{width:50, height:55}} />

};

const paymentMethods = [
  { id: "card", label: "Credit/Debit Card", icon: icons.card },
  { id: "upi", label: "UPI", icon: icons.upi },
  { id: "wallet", label: "Wallet", icon: icons.wallet },
  { id: "paypal", label: "PayPal", icon: icons.paypal },
  { id: "cod", label: "Cash on Delivery", icon: icons.cod },
];

function PaymentForm() {
  const [selected, setSelected] = useState(paymentMethods[0].id);

  const renderFields = () => {
    switch (selected) {
      case "card":
        return (
          <>
            <input type="text" placeholder="Card Number" required /><br />
            <input type="text" placeholder="Expiry MM/YY" required /><br />
            <input type="text" placeholder="CVV" required />
          </>
        );
      case "upi":
        return <input type="text" placeholder="Enter UPI ID" required />;
      case "wallet":
        return <input type="text" placeholder="PhonePe/Paytm Number" required />;
      case "paypal":
        return <input type="email" placeholder="PayPal Email" required />;
      case "cod":
        return <div>Pay with cash upon delivery</div>;
      default:
        return null;
    }
  };

  return (
    <form style={{ maxWidth: 350, margin: "auto" }}>
      <h2>Select Payment Method</h2>
      {paymentMethods.map((method) => (
        <label key={method.id} style={{ display: "block", margin: "12px 0" }}>
          <input
            type="radio"
            name="payment"
            value={method.id}
            checked={selected === method.id}
            onChange={() => setSelected(method.id)}
          />
          <span style={{ fontSize: 24, marginRight: 8 }}>{method.icon}</span>
          {method.label}
        </label>
      ))}

      <div style={{ margin: "18px 0" }}>{renderFields()}</div>
      <button type="submit">Pay Now</button>
      <Payment/>
    </form>
  );
}

export default PaymentForm;