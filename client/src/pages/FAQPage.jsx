import { useState } from "react";

const FAQItem = ({ question, answer }) => {
  const [open, setOpen] = useState(false);

  return (
    <div className="border-b border-gray-200 py-4">
      <button
        onClick={() => setOpen(!open)}
        className="w-full flex justify-between items-center text-left focus:outline-none"
      >
        <span className="text-base md:text-lg font-medium text-gray-800">{question}</span>
        <svg
          className={`w-5 h-5 transform transition-transform duration-300 ${open ? "rotate-180" : ""}`}
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
          viewBox="0 0 24 24"
        >
          <path d="M19 9l-7 7-7-7" />
        </svg>
      </button>
      {open && <p className="text-sm md:text-base text-gray-600 mt-2">{answer}</p>}
    </div>
  );
};

const FAQPage = () => {
  const faqs = [
    {
      question: "How long does delivery take?",
      answer: "We usually deliver within 30 to 60 minutes in serviceable areas.",
    },
    {
      question: "What is your return policy?",
      answer: "Items can be returned within 7 days if they are unused and in original condition.",
    },
    {
      question: "How can I track my order?",
      answer: "Log into your account and navigate to 'My Orders' to view real-time tracking.",
    },
    {
      question: "What payment methods do you accept?",
      answer: "We accept UPI, cards, cash on delivery, and all major wallets.",
    },
    {
      question: "Can I cancel an order?",
      answer: "Yes, you can cancel orders before dispatch via your order history page.",
    },
  ];

  return (
    <div className="bg-white min-h-screen px-4 sm:px-6 lg:px-8 py-10">
      <div className="max-w-4xl mx-auto">
        <h1 className="text-3xl md:text-4xl font-bold text-center text-gray-900 mb-8">
          Frequently Asked Questions
        </h1>
        <div className="space-y-4">
          {faqs.map((faq, index) => (
            <FAQItem key={index} question={faq.question} answer={faq.answer} />
          ))}
        </div>
      </div>
    </div>
  );
};

export default FAQPage;
