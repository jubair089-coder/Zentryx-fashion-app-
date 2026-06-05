import React, { useState } from 'react';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faEye, faEyeSlash } from '@fortawesome/free-solid-svg-icons';
import { Link } from 'react-router-dom';

function Signup() {
  const [passwordShow, setPasswordShow] = useState(false);
  const [confirmPasswordShow, setConfirmPasswordShow] = useState(false);

  return (
    <div className="min-h-screen flex items-center justify-center bg-white p-4 font-sans">
      <div className="w-full max-w-[360px] border border-gray-100 p-8 transition-all shadow-xl">

        {/* Header */}
        <div className="mb-10 text-center">
          <h1 className="text-[16px] font-semibold uppercase tracking-[0.5em] text-gray-900 mb-2">Register</h1>
          <p className="text-[9px] text-gray-400 uppercase tracking-[0.3em]">Create your account</p>
        </div>

        <form className="flex flex-col gap-6">
          {/* Inputs */}
          <input
            className="w-full py-2 border-b border-gray-200 outline-none text-[12px] font-light tracking-[0.1em] focus:border-black transition-all placeholder:text-gray-500 uppercase"
            type="text"
            placeholder="Full Name"
            required
          />

          <input
            className="w-full py-2 border-b border-gray-200 outline-none text-[12px] font-light tracking-[0.1em] focus:border-black transition-all placeholder:text-gray-500 uppercase"
            type="email"
            placeholder="Email"
            required
          />

          <div className="relative">
            <input
              className="w-full py-2 border-b border-gray-200 outline-none text-[12px] font-light tracking-[0.1em] focus:border-black transition-all placeholder:text-gray-500 uppercase"
              type={passwordShow ? 'text' : 'password'}
              placeholder="Password"
              required
            />
            <FontAwesomeIcon
              className="absolute top-2 right-0 text-gray-400 cursor-pointer text-[12px] hover:text-black"
              icon={passwordShow ? faEyeSlash : faEye}
              onClick={() => setPasswordShow(!passwordShow)}
            />
          </div>

          <div className="relative">
            <input
              className="w-full py-2 border-b border-gray-200 outline-none text-[12px] font-light tracking-[0.1em] focus:border-black transition-all placeholder:text-gray-500 uppercase"
              type={confirmPasswordShow ? 'text' : 'password'}
              placeholder="Confirm Password"
              required
            />
            <FontAwesomeIcon
              className="absolute top-2 right-0 text-gray-400 cursor-pointer text-[12px] hover:text-black"
              icon={confirmPasswordShow ? faEyeSlash : faEye}
              onClick={() => setConfirmPasswordShow(!confirmPasswordShow)}
            />
          </div>

          {/* Checkbox */}
          <div className="flex items-center gap-2 mt-1">
            <input id="terms" type="checkbox" className="w-3 h-3 appearance-none border border-gray-300 checked:bg-black checked:border-black cursor-pointer" required />
            <label htmlFor="terms" className="text-[9px] text-gray-400 uppercase tracking-[0.15em] cursor-pointer hover:text-black">I agree to the terms & conditions</label>
          </div>

          {/* Button */}
          <button className="w-full bg-black text-white py-3 text-[11px] font-bold tracking-[0.4em] uppercase hover:bg-gray-400  transition-all duration-500 cursor-pointer active:scale-95">
            Sign Up
          </button>

          {/* Footer */}
          <p className="text-center text-gray-400 text-[9px] uppercase tracking-[0.2em] mt-2">
            Already Member? <Link to="/Login" className="text-black font-bold ml-1 border-b border-black pb-0.5 hover:text-gray-500">Login</Link>
          </p>
        </form>

      </div>
    </div>
  );
}

export default Signup;         