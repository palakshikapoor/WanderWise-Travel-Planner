
import React, { useState } from "react";
import {
  CreditCard,
  Smartphone,
  Banknote,
  CalendarDays,
  Users,
  MapPin,
  ArrowLeft,
  ArrowRight,
  ShieldCheck,
  CheckCircle,
  Wallet,
} from "lucide-react";

export default function Checkout({
  booking,
  onBack,
  onConfirm,
}) {
  const [method, setMethod] = useState("card");
  const [processing, setProcessing] = useState(false);
  const [cardNumber, setCardNumber] = useState("");
  const [expiry, setExpiry] = useState("");
  const [cvv, setCvv] = useState("");
  const [upiId, setUpiId] = useState("");

  const price = Number(
    booking?.totalAmount ??
    booking?.totalPrice ??
    booking?.price ??
    0
  );

  const money = (amount) =>
    new Intl.NumberFormat("en-IN", {
      style: "currency",
      currency: "INR",
      maximumFractionDigits: 0,
    }).format(amount);

  const methods = [
    { id: "card", label: "Card", detail: "Credit or debit card", Icon: CreditCard },
    { id: "upi", label: "UPI", detail: "Scan or enter UPI ID", Icon: Smartphone },
    { id: "cash", label: "Cash", detail: "Pay at destination", Icon: Banknote },
  ];

  const confirmPayment = async (event) => {
    event.preventDefault();
    if (processing) return;

    setProcessing(true);

    try {
      if (onConfirm) {
        await onConfirm({
          paymentMethod: method,
          paymentStatus:
            method === "cash" ? "pending" : "simulated",
          simulated: true,
        });
      }
    } catch (error) {
      console.error("Booking confirmation failed:", error);
      alert("Unable to confirm your booking. Please try again.");
    } finally {
      setProcessing(false);
    }
  };

  return (
    <main className="container page-content">
      <div className="page-hero">
        <div className="eyebrow eyebrow-dark">
          SECURE BOOKING
        </div>
        <h1>
          Complete your <em>booking.</em>
        </h1>
        <p>Choose a payment method for your next adventure.</p>
      </div>

      <form onSubmit={confirmPayment}>
        <div
          style={{
            display: "grid",
            gridTemplateColumns: "minmax(260px, 0.8fr) minmax(0, 1.5fr)",
            gap: 24,
            alignItems: "start",
          }}
        >
          <section className="payment-note" style={{ display: "block" }}>
            <h2>Booking summary</h2>

            <h3>{booking?.packageTitle || booking?.title || "Your trip"}</h3>

            <p>
              <MapPin size={16} />{" "}
              {booking?.destination || booking?.destinationName || "Your destination"}
            </p>

            <p>
              <CalendarDays size={16} />{" "}
              {booking?.startDate || "Travel date to be confirmed"}
            </p>

            <p>
              <Users size={16} />{" "}
              {booking?.travellers || 1} traveller(s)
            </p>

            <hr />

            <p>
              Total amount
              <strong style={{ float: "right" }}>
                {money(price)}
              </strong>
            </p>
          </section>

          <section>
            <h2>Select payment method</h2>

            <div
              style={{
                display: "grid",
                gridTemplateColumns: "repeat(3, minmax(0, 1fr))",
                gap: 10,
                marginBottom: 20,
              }}
            >
              {methods.map(({ id, label, detail, Icon }) => (
                <button
                  key={id}
                  type="button"
                  className={
                    method === id
                      ? "button button-dark"
                      : "button button-plain"
                  }
                  onClick={() => setMethod(id)}
                  aria-pressed={method === id}
                  style={{
                    minHeight: 90,
                    display: "flex",
                    flexDirection: "column",
                    alignItems: "center",
                    justifyContent: "center",
                    gap: 5,
                  }}
                >
                  <Icon size={22} />
                  <strong>{label}</strong>
                  <small>{detail}</small>
                </button>
              ))}
            </div>

            {method === "card" && (
              <div className="payment-note">
                <h3>
                  <CreditCard size={18} /> Card details
                </h3>
                <label>
                  Card number
                  <input
                    value={cardNumber}
                    onChange={(e) => setCardNumber(e.target.value)}
                    placeholder="1234 5678 9012 3456"
                    inputMode="numeric"
                    maxLength={19}
                    required
                  />
                </label>

                <div className="form-row">
                  <label>
                    Expiry date
                    <input
                      value={expiry}
                      onChange={(e) => setExpiry(e.target.value)}
                      placeholder="MM/YY"
                      maxLength={5}
                      required
                    />
                  </label>
                  <label>
                    CVV
                    <input
                      value={cvv}
                      onChange={(e) => setCvv(e.target.value)}
                      placeholder="123"
                      inputMode="numeric"
                      maxLength={4}
                      required
                    />
                  </label>
                </div>
                <small>
                  Sample details only. Do not enter real card information.
                </small>
              </div>
            )}

            {method === "upi" && (
              <div className="payment-note">
                <h3>
                  <Smartphone size={18} /> UPI payment simulation
                </h3>

                <div
                  aria-label="Decorative demo QR code, not scannable"
                  style={{
                    width: 144,
                    height: 144,
                    margin: "18px auto",
                    display: "grid",
                    gridTemplateColumns: "repeat(13, 1fr)",
                    gap: 2,
                    padding: 8,
                    background: "#fff",
                    border: "1px solid #ddd",
                  }}
                >
                  {Array.from({ length: 169 }, (_, i) => {
                    const x = i % 13;
                    const y = Math.floor(i / 13);

                    const finder = (fx, fy) =>
                      x >= fx && x < fx + 5 &&
                      y >= fy && y < fy + 5 &&
                      (
                        x === fx || x === fx + 4 ||
                        y === fy || y === fy + 4 ||
                        (x === fx + 2 && y === fy + 2)
                      );

                    const dark =
                      finder(0, 0) ||
                      finder(8, 0) ||
                      finder(0, 8) ||
                      ((i * 7 + x * 3 + y * 5) % 11 < 5);

                    return (
                      <span
                        key={i}
                        style={{
                          background: dark ? "#1d2939" : "#fff",
                        }}
                      />
                    );
                  })}
                </div>

                <p style={{ textAlign: "center" }}>
                  Illustrative QR code — it cannot initiate a real payment.
                </p>

                <label>
                  UPI ID (optional)
                  <input
                    value={upiId}
                    onChange={(e) => setUpiId(e.target.value)}
                    placeholder="name@example"
                  />
                </label>
              </div>
            )}

            {method === "cash" && (
              <div className="payment-note">
                <h3>
                  <Wallet size={18} /> Pay at destination
                </h3>
                <p>
                  Your booking request will be saved with payment pending.
                  No money is collected through this website.
                </p>
              </div>
            )}

            <div className="total-line">
              <span>Total</span>
              <strong>{money(price)}</strong>
            </div>

            <button
              type="submit"
              className="button button-dark full-button"
              disabled={processing}
            >
              {processing
                ? "Confirming..."
                : method === "cash"
                  ? "Confirm Booking"
                  : "Confirm Simulated Payment"}
              {!processing && <ArrowRight size={16} />}
            </button>

            <p style={{ textAlign: "center" }}>
              <ShieldCheck size={16} /> Simulation only. No real payment
              will be processed.
            </p>

            <button
              type="button"
              className="button button-plain"
              onClick={onBack}
            >
              <ArrowLeft size={16} /> Back to booking
            </button>
          </section>
        </div>
      </form>
    </main>
  );
}
