// Render demonstration payment options without collecting real payments.
export function PaymentMethods({
  method,
  setMethod,
}: {
  method: string;
  setMethod: (v: string) => void;
}) {
  return (
    <div className="payment-methods">
      <h3>Select Payment Method</h3>
      {['Card (demo)', 'PayFast (demo)', 'Apple Pay (demo)', 'Google Pay (demo)'].map((m) => (
        <label key={m}>
          <input
            type="radio"
            name="payment"
            checked={method === m}
            onChange={() => setMethod(m)}
          />
          {m}
        </label>
      ))}
      <p className="muted">Demo checkout only. No real payment is collected.</p>
    </div>
  );
}
