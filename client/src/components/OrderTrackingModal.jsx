import React from "react";
import ReactDOM from "react-dom";

const steps = [
  "Ordered",
  "Processing",
  "Shipped",
  "Out for Delivery",
  "Delivered"
];

const OrderTrackingModal = ({ order, onClose }) => {
  if (!order) return null;

  const statusHistory =
    Array.isArray(order.statusTimeline) && order.statusTimeline.length
      ? order.statusTimeline
      : [{
          status: order.status || "Ordered",
          timestamp:
            order.updatedAt ||
            order.createdAt ||
            new Date().toISOString()
        }];

  const currentStatus =
    statusHistory[statusHistory.length - 1]?.status || "Ordered";

  const currentIndex = steps.indexOf(currentStatus);

  const getStepDate = (step) => {
    const match = statusHistory.find((s) => s.status === step);
    return match
      ? new Date(match.timestamp).toLocaleDateString()
      : null;
  };

  const modalContent = (
    <div
      onClick={onClose}
      className="fixed inset-0 z-50 bg-black/70 backdrop-blur-sm flex items-center justify-center px-3"
    >
      <div
        onClick={(e) => e.stopPropagation()}
        className="w-full max-w-md sm:max-w-lg bg-gray-900 border border-gray-800 rounded-xl p-4 sm:p-6 text-gray-200 shadow-2xl"
      >
        {/* Header */}
        <h2 className="text-lg sm:text-xl font-semibold text-center mb-4 text-gray-100">
          Delivery Status
        </h2>

        {/* Timeline */}
        <div className="flex flex-col mt-2 space-y-2">
          {steps.map((step, i) => {
            const isCompleted = i < currentIndex;
            const isCurrent = i === currentIndex;

            return (
              <div key={i} className="flex items-start gap-4">
                
                {/* Circle + Line */}
                <div className="flex flex-col items-center">
                  <div
                    className={`w-7 h-7 sm:w-8 sm:h-8 rounded-full flex items-center justify-center text-xs sm:text-sm font-semibold border-2 transition ${
                      isCompleted
                        ? "bg-gray-600 text-white border-gray-600"
                        : isCurrent
                        ? "bg-gray-300 text-black border-gray-300"
                        : "bg-gray-800 text-gray-500 border-gray-700"
                    }`}
                  >
                    {i + 1}
                  </div>

                  {i < steps.length - 1 && (
                    <div className="w-[2px] h-8 sm:h-10 bg-gray-700"></div>
                  )}
                </div>

                {/* Text */}
                <div className="flex-1">
                  <p
                    className={`text-sm sm:text-base font-medium ${
                      isCompleted
                        ? "text-gray-300"
                        : isCurrent
                        ? "text-white"
                        : "text-gray-500"
                    }`}
                  >
                    {step}
                  </p>

                  {getStepDate(step) && (
                    <p className="text-xs text-gray-500 mt-1">
                      {getStepDate(step)}
                    </p>
                  )}
                </div>
              </div>
            );
          })}
        </div>

        {/* Button */}
        <div className="mt-6 flex justify-center">
          <button
            onClick={onClose}
            className="w-full sm:w-auto text-sm px-6 py-3 rounded-md bg-gradient-to-r from-gray-700 to-gray-800 text-white hover:from-gray-600 hover:to-gray-700 transition"
          >
            Close
          </button>
        </div>
      </div>
    </div>
  );

  return ReactDOM.createPortal(
    modalContent,
    document.getElementById("modal-root")
  );
};

export default OrderTrackingModal;