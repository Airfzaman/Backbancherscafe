import React, { useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import toast from "react-hot-toast";
import { useAppContext } from "../context/AppContext";

const ResetPasswordForm = () => {
  const { axios } = useAppContext();
  const { token } = useParams();
  const navigate = useNavigate();

  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");

  const onSubmitHandler = async (e) => {
    e.preventDefault();

    if (password !== confirmPassword) {
      return toast.error("Passwords do not match");
    }

    try {
      const { data } = await axios.post(`/api/user/reset-password/${token}`, {
        password,
      });

      if (data.success) {
        toast.success("Password updated successfully!");
        navigate("/");
      } else {
        toast.error(data.message);
      }
    } catch (error) {
      toast.error(error.message);
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/70 backdrop-blur-sm">

      <form
        onSubmit={onSubmitHandler}
        onClick={(e) => e.stopPropagation()}
        className="flex flex-col gap-5 w-80 sm:w-[360px] p-8 rounded-2xl bg-gray-900 border border-gray-800 shadow-2xl text-gray-200"
      >

        {/* Title */}
        <h2 className="text-2xl font-semibold text-center text-white">
          Reset Password 🔒
        </h2>

        {/* New Password */}
        <div>
          <label className="text-sm text-gray-400">New Password</label>
          <input
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            placeholder="Enter new password"
            className="w-full mt-1 px-4 py-2 bg-gray-800 border border-gray-700 rounded-lg text-gray-200 placeholder-gray-500 outline-none focus:border-gray-500"
            type="password"
            required
          />
        </div>

        {/* Confirm Password */}
        <div>
          <label className="text-sm text-gray-400">Confirm Password</label>
          <input
            value={confirmPassword}
            onChange={(e) => setConfirmPassword(e.target.value)}
            placeholder="Confirm password"
            className="w-full mt-1 px-4 py-2 bg-gray-800 border border-gray-700 rounded-lg text-gray-200 placeholder-gray-500 outline-none focus:border-gray-500"
            type="password"
            required
          />
        </div>

        {/* Button */}
        <button className="w-full py-2 bg-gray-800 hover:bg-gray-700 border border-gray-700 rounded-lg text-white font-medium transition">
          Reset Password
        </button>

      </form>
    </div>
  );
};

export default ResetPasswordForm;