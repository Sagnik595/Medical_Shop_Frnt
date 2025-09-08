import React from "react";

const Payment = (props) => {
  return (
    <div className="min-h-screen bg-gray-100 flex items-center justify-center p-6">
      <div className="w-full max-w-4xl bg-white rounded-2xl shadow-2xl overflow-hidden">
        {/* Header */}
        <div className="bg-gradient-to-r from-purple-600 to-pink-500 p-6">
          <h2 className="text-2xl md:text-3xl font-bold text-white text-center">
            Secure Payment
          </h2>
          <p className="text-center text-purple-100 mt-1">
            Complete your purchase safely
          </p>
        </div>

        {/* Content */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 p-8">
          {/* Payment Form */}
          <div className="md:col-span-2">
            <h3 className="text-lg font-semibold text-gray-800 mb-4">
              Payment Information
            </h3>
            <form className="space-y-4">
              {/* Card Number */}
              <div>
                <label className="block text-sm font-medium text-gray-600 mb-1">
                  Card Number
                </label>
                <input
                  type="text"
                  placeholder="1234 5678 9012 3456"
                  className="w-full rounded-lg border border-gray-300 px-4 py-3 text-gray-700 focus:border-purple-500 focus:ring focus:ring-purple-200"
                />
              </div>

              {/* Cardholder Name */}
              <div>
                <label className="block text-sm font-medium text-gray-600 mb-1">
                  Cardholder Name
                </label>
                <input
                  type="text"
                  placeholder="Full Name"
                  className="w-full rounded-lg border border-gray-300 px-4 py-3 text-gray-700 focus:border-purple-500 focus:ring focus:ring-purple-200"
                />
              </div>

              {/* Expiry + CVV */}
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-gray-600 mb-1">
                    Expiry Date
                  </label>
                  <input
                    type="text"
                    placeholder="MM/YY"
                    className="w-full rounded-lg border border-gray-300 px-4 py-3 text-gray-700 focus:border-purple-500 focus:ring focus:ring-purple-200"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-600 mb-1">
                    CVV
                  </label>
                  <input
                    type="password"
                    placeholder="***"
                    className="w-full rounded-lg border border-gray-300 px-4 py-3 text-gray-700 focus:border-purple-500 focus:ring focus:ring-purple-200"
                  />
                </div>
              </div>

              {/* Billing Address */}
              <div>
                <label className="block text-sm font-medium text-gray-600 mb-1">
                  Billing Address
                </label>
                <input
                  type="text"
                  placeholder="Street, City, State"
                  className="w-full rounded-lg border border-gray-300 px-4 py-3 text-gray-700 focus:border-purple-500 focus:ring focus:ring-purple-200"
                />
              </div>
            </form>
          </div>

          {/* Order Summary */}
          <div className="bg-gray-50 rounded-xl p-6 shadow-inner">
            <h3 className="text-lg font-semibold text-gray-800 mb-4">
              Order Summary
            </h3>
            <ul className="space-y-3 mb-6">
              <li className="flex justify-between text-gray-700">
                <span>Subtotal</span>
                <span>Rs.{props.sum}</span>
              </li>
              <li className="flex justify-between text-gray-700">
                <span>Shipping</span>
                <span>Rs.50.00</span>
              </li>
              <li className="flex justify-between text-gray-700">
                <span>Tax</span>
                <span>Rs.20.50</span>
              </li>
              <li className="border-t border-gray-300 pt-3 flex justify-between font-semibold text-gray-900">
                <span>Total</span>
                <span>Rs.{(props.sum + 50.00 + 20.50).toFixed(2)}</span>
              </li>
            </ul>

            <button className="cursor-pointer w-full rounded-lg bg-gradient-to-r from-purple-600 to-pink-500 py-3 text-lg font-bold text-white shadow-lg transition-all duration-300 hover:scale-[1.02] hover:shadow-xl active:scale-95">
              Pay Now
            </button>
            <p className="mt-3 text-xs text-gray-500 text-center">
              Transactions are encrypted and secure
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Payment;
