import React, { useState } from "react";
import CardFront from "../components/CardFront.jsx";
import CardBack from "./CardBack.jsx";
import { CircleCheck } from "lucide-react";

const CardForm = () => {
  const [cardNumber, setCardNumber] = useState("");
  const [cardName, setCardName] = useState("");
  const [expMonth, setExpMonth] = useState("");
  const [expYear, setExpYear] = useState("");
  const [cvc, setCvc] = useState("");
  const [success, setSuccess] = useState(false);

  const [cardData, setCardData] = useState({
    cardNumber: "",
    cardName: "",
    expMonth: "",
    expYear: "",
    cvc: "",
  });

  const [errors, setErrors] = useState({});

  const handleSubmit = (e) => {
    e.preventDefault();

    const updatedCardData = {
      cardNumber,
      cardName,
      expMonth,
      expYear,
      cvc,
    };
    setCardData(updatedCardData);

    const newErrors = {};

    if (!/^\d{16}$/.test(updatedCardData.cardNumber.replace(/\s/g, ""))) {
      newErrors.cardNumber = "Wrong format, numbers only.";
    }

    if (!updatedCardData.cardName.trim()) {
      newErrors.cardName = "Card name is required.";
    }

    const month = parseInt(expMonth, 10);
    if (!/^\d{2}$/.test(expMonth) || month < 1 || month > 12) {
      newErrors.expMonth = "Can't be blank";
    }

    const year = parseInt(expYear, 10);
    if (!/^\d{2}$/.test(expYear)) {
      newErrors.expYear = "";
    }

    if (!/^\d{3,4}$/.test(updatedCardData.cvc)) {
      newErrors.cvc = "Can't be blank.";
    }

    setErrors(newErrors);

    if (Object.keys(newErrors).length === 0) {
      setSuccess(true); // ✅ Show confirmation screen
    }
  };

  return (
    <div className="flex items-center justify-center w-full h-auto min-h-screen mt-10 sm:mt-16 md:mt-24">
      {success ? (
        // ✅ SUCCESS MESSAGE SECTION
        <div className="text-center space-y-4 bg-white p-8 rounded">
          <CircleCheck className="w-16 h-16 mx-auto text-white rounded-full bg-purple-500 " />
          <h2 className="text-2xl font-semibold text-black">THANK YOU!</h2>
          <p className="text-gray-700">We’ve added your card details</p>
          <button
            onClick={() => window.location.reload()}
            className="mt-6 px-18 py-2 bg-[hsl(278,68%,11%)] text-white rounded hover:bg-purple-800 transition"
          >
            Continue
          </button>
        </div>
      ) : (
        <>
          <CardFront
            cardNumber={cardNumber}
            cardName={cardName}
            expiry={`${expMonth}/${expYear}`}
          />

          <form
            onSubmit={handleSubmit}
            className="w-full max-w-sm text-left space-y-6"
          >
            {/* Cardholder Name */}
            <div className="w-full">
              <label
                htmlFor="cardholder-name"
                className="block text-sm font-medium text-gray-700 mb-1 tracking-wide"
              >
                CARDHOLDER NAME
              </label>
              <input
                id="cardholder-name"
                type="text"
                value={cardName}
                onChange={(e) => setCardName(e.target.value)}
                placeholder="e.g. Jane Appleseed"
                className="w-full rounded-md border border-gray-100 p-2 focus:outline-none focus:ring-2 focus:ring-purple-500"
              />
              {errors.cardName && (
                <p className="text-red-500 text-sm mt-1">{errors.cardName}</p>
              )}
            </div>

            {/* Card Number */}
            <div className="w-full">
              <label
                htmlFor="card-number"
                className="block text-sm font-medium text-gray-700 mb-1 tracking-wide"
              >
                CARD NUMBER
              </label>
              <input
                id="card-number"
                type="text"
                value={cardNumber}
                onChange={(e) => setCardNumber(e.target.value)}
                placeholder="e.g. 1234 5678 9123 0000"
                className="w-full rounded-md border border-gray-300 p-2 focus:outline-none focus:ring-2 focus:ring-purple-500"
              />
              {errors.cardNumber && (
                <p className="text-red-500 text-sm mt-1">{errors.cardNumber}</p>
              )}
            </div>

            {/* Expiry and CVC */}
            <div className="flex gap-4">
              {/* Expiry Date */}
              <div className="w-full">
                <label
                  htmlFor="exp-month"
                  className="block text-sm font-medium text-gray-700 mb-1"
                >
                  EXP. DATE (MM/YY)
                </label>
                <div className="flex gap-2">
                  <input
                    id="exp-month"
                    type="text"
                    value={expMonth}
                    onChange={(e) => setExpMonth(e.target.value)}
                    placeholder="MM"
                    maxLength="2"
                    className="w-1/2 rounded-md border border-gray-300 p-2 focus:outline-none focus:ring-2 focus:ring-purple-500"
                  />
                  <input
                    id="exp-year"
                    type="text"
                    value={expYear}
                    onChange={(e) => setExpYear(e.target.value)}
                    placeholder="YY"
                    maxLength="2"
                    className="w-1/2 rounded-md border border-gray-300 p-2 focus:outline-none
                focus:ring-2 focus:ring-purple-500"
                  />
                  {(errors.expMonth || errors.expYear) && (
                    <p className="text-red-500 text-sm mt-1">
                      {errors.expMonth || errors.expYear}
                    </p>
                  )}
                </div>
              </div>

              {/* CVC */}
              <div className="flex flex-col items-center gap-4 mt-6">
                <CardBack cvc={cvc} />
                <input
                  type="text"
                  maxLength="3"
                  placeholder="CVC"
                  value={cvc}
                  onChange={(e) => setCvc(e.target.value)}
                  className="border border-gray-300 rounded px-4 py-2 w-40 text-center focus:outline-none focus:border-purple-500 focus:ring-purple-500 transition duration-150"
                />
                {errors.cvc && (
                  <p className="text-red-500 text-sm mt-1">{errors.cvc}</p>
                )}
              </div>
            </div>

            {/* Confirm Button */}
            <button
              type="submit"
              className="w-full bg-[hsl(278,68%,11%)] text-white py-3 px-6 rounded hover:bg-purple-800 transition"
            >
              Confirm
            </button>
          </form>
        </>
      )}
    </div>
  );
};

export default CardForm;
