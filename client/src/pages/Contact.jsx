import React from "react";
import { Helmet } from "react-helmet";

const ContactPage = () => {
  return (
    <>
      <Helmet>
        <title>Contact | Backbenchers Cafe</title>
        <meta
          name="description"
          content="Get in touch with Backbenchers Cafe. We’re here to help with orders, feedback, and support."
        />
      </Helmet>

      <div className="min-h-screen bg-gray-950 text-gray-200 flex flex-col lg:flex-row items-center justify-center px-6 py-12 gap-12">

        {/* LEFT - CONTACT INFO */}
        <section className="w-full max-w-xl">
          <h1 className="text-3xl md:text-4xl font-semibold text-white mb-4">
            Contact Backbenchers Cafe
          </h1>

          <p className="text-gray-400 mb-8">
            Have questions about your order or want to give feedback?  
            We’d love to hear from you.
          </p>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 text-sm">

            <div className="flex items-start gap-3 bg-gray-900 p-4 rounded-xl border border-gray-800">
              <span className="text-green-500 text-lg">📧</span>
              <div>
                <p className="font-semibold text-white">Email</p>
                <p className="text-gray-400">support@backbenchers.com</p>
              </div>
            </div>

            <div className="flex items-start gap-3 bg-gray-900 p-4 rounded-xl border border-gray-800">
              <span className="text-green-500 text-lg">🌐</span>
              <div>
                <p className="font-semibold text-white">Website</p>
                <p className="text-gray-400">www.backbencherscafe.com</p>
              </div>
            </div>

            <div className="flex items-start gap-3 bg-gray-900 p-4 rounded-xl border border-gray-800">
              <span className="text-green-500 text-lg">📞</span>
              <div>
                <p className="font-semibold text-white">Phone</p>
                <p className="text-gray-400">+91-XXXXXXXXXX</p>
              </div>
            </div>

            <div className="flex items-start gap-3 bg-gray-900 p-4 rounded-xl border border-gray-800">
              <span className="text-green-500 text-lg">📍</span>
              <div>
                <p className="font-semibold text-white">Location</p>
                <p className="text-gray-400">Your City, India</p>
              </div>
            </div>

          </div>
        </section>

        {/* RIGHT - FORM */}
        <section className="w-full max-w-xl bg-gray-900 border border-gray-800 rounded-2xl p-8 shadow-xl">
          
          <h2 className="text-2xl md:text-3xl font-semibold text-white mb-6">
            Get in touch
          </h2>

          <form className="space-y-5">

            <input
              type="text"
              placeholder="Your Name"
              className="w-full px-4 py-3 bg-gray-800 border border-gray-700 rounded-lg text-gray-200 placeholder-gray-500 outline-none focus:border-green-500"
            />

            <input
              type="email"
              placeholder="Email Address"
              className="w-full px-4 py-3 bg-gray-800 border border-gray-700 rounded-lg text-gray-200 placeholder-gray-500 outline-none focus:border-green-500"
            />

            <input
              type="tel"
              placeholder="Phone Number"
              className="w-full px-4 py-3 bg-gray-800 border border-gray-700 rounded-lg text-gray-200 placeholder-gray-500 outline-none focus:border-green-500"
            />

            <textarea
              rows="4"
              placeholder="Your Message"
              className="w-full px-4 py-3 bg-gray-800 border border-gray-700 rounded-lg text-gray-200 placeholder-gray-500 outline-none focus:border-green-500"
            />

            <button
              type="submit"
              className="w-full py-3 bg-gray-800 border border-gray-700 hover:bg-gray-900 cursor-pointer rounded-lg text-white font-medium transition"
            >
              Send Message
            </button>

          </form>
        </section>

      </div>
    </>
  );
};

export default ContactPage;