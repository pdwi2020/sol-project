// components/auth/SignUpForm.tsx
"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useState } from "react";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { useAuth } from "@/hooks/useAuth";
import {
  faEnvelope,
  faUser,
  faArrowLeft,
} from "@fortawesome/free-solid-svg-icons";
import PasswordField from "./PasswordField";
import SocialButtons from "./SocialButtons";

export default function SignUpForm({ onSwitch }: { onSwitch: () => void }) {
  const router = useRouter();
  const { signUpWithEmail } = useAuth();
  const [formData, setFormData] = useState({ name: '', email: '', password: '', confirmPassword: '' });
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setFormData(prev => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const handleSignup = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setError('');
    
    if (formData.password !== formData.confirmPassword) {
      setError('Passwords do not match');
      return;
    }
    
    setLoading(true);
    const result = await signUpWithEmail(formData.name, formData.email, formData.password);
    
    if (result.success) {
      router.push("/dashboard");
    } else {
      setError(result.error || 'Registration failed');
    }
    setLoading(false);
  };

  return (
    <div className="w-full glass-card rounded-2xl p-8">
      <button
        onClick={onSwitch}
        className="absolute top-6 left-6 text-gray-500 dark:text-gray-400 hover:text-gray-800 dark:hover:text-gray-200 transition-colors"
        aria-label="Back to login"
      >
        <FontAwesomeIcon icon={faArrowLeft} className="text-xl" />
      </button>

      <div className="text-center mb-8">
        <h1 className="text-3xl font-bold mb-2 text-gray-800 dark:text-gray-100">
          Create Account
        </h1>
        <p className="text-gray-600 dark:text-gray-300">
          Start your mental wellness journey today
        </p>
      </div>

      <form onSubmit={handleSignup} className="text-left">
        {error && (
          <div className="mb-4 p-3 bg-red-100 dark:bg-red-900/20 border border-red-300 dark:border-red-700 rounded-lg text-red-700 dark:text-red-300 text-sm">
            {error}
          </div>
        )}
        
        {/* Name Input */}
        <div className="mb-4">
          <label
            htmlFor="signup-name"
            className="block text-sm font-medium mb-2 text-gray-800 dark:text-gray-100"
          >
            Full Name
          </label>
          <div className="relative">
            <input
              id="signup-name"
              name="name"
              type="text"
              value={formData.name}
              onChange={handleInputChange}
              className="form-input w-full px-4 py-3 rounded-lg border border-white/30 bg-white/20 dark:border-white/20 dark:bg-white/10 focus:outline-none focus:border-blue-400 transition-colors placeholder-gray-500 dark:placeholder-gray-400"
              placeholder="John Doe"
              required
            />
            <FontAwesomeIcon
              icon={faUser}
              className="absolute right-3 top-1/2 transform -translate-y-1/2 text-gray-500 dark:text-gray-400"
            />
          </div>
        </div>
        {/* Email Input */}
        <div className="mb-4">
          <label
            htmlFor="signup-email"
            className="block text-sm font-medium mb-2 text-gray-800 dark:text-gray-100"
          >
            Email Address
          </label>
          <div className="relative">
            <input
              id="signup-email"
              name="email"
              type="email"
              value={formData.email}
              onChange={handleInputChange}
              className="form-input w-full px-4 py-3 rounded-lg border border-white/30 bg-white/20 dark:border-white/20 dark:bg-white/10 focus:outline-none focus:border-blue-400 transition-colors placeholder-gray-500 dark:placeholder-gray-400"
              placeholder="you@example.com"
              required
            />
            <FontAwesomeIcon
              icon={faEnvelope}
              className="absolute right-3 top-1/2 transform -translate-y-1/2 text-gray-500 dark:text-gray-400"
            />
          </div>
        </div>
        {/* Password Inputs */}
        <div className="mb-4">
          <label className="block text-sm font-medium mb-2 text-gray-800 dark:text-gray-100">
            Password
          </label>
          <input
            name="password"
            type="password"
            value={formData.password}
            onChange={handleInputChange}
            className="form-input w-full px-4 py-3 rounded-lg border border-white/30 bg-white/20 dark:border-white/20 dark:bg-white/10 focus:outline-none focus:border-blue-400 transition-colors placeholder-gray-500 dark:placeholder-gray-400"
            placeholder="••••••••"
            required
          />
        </div>
        <div className="mb-6">
          <label className="block text-sm font-medium mb-2 text-gray-800 dark:text-gray-100">
            Confirm Password
          </label>
          <input
            name="confirmPassword"
            type="password"
            value={formData.confirmPassword}
            onChange={handleInputChange}
            className="form-input w-full px-4 py-3 rounded-lg border border-white/30 bg-white/20 dark:border-white/20 dark:bg-white/10 focus:outline-none focus:border-blue-400 transition-colors placeholder-gray-500 dark:placeholder-gray-400"
            placeholder="••••••••"
            required
          />
        </div>

        <div className="mb-6">
          <label className="flex items-start">
            <input
              type="checkbox"
              className="mt-1 w-5 h-5 rounded border-gray-300 dark:border-gray-600 text-blue-600 focus:ring-blue-500"
              required
            />
            <span className="ml-2 text-sm text-gray-800 dark:text-gray-100">
              I agree to the{" "}
              <Link
                href="/terms"
                className="text-blue-600 hover:underline font-semibold"
              >
                Terms of Service
              </Link>{" "}
              and{" "}
              <Link
                href="/privacy"
                className="text-blue-600 hover:underline font-semibold"
              >
                Privacy Policy
              </Link>
            </span>
          </label>
        </div>
        <button
          type="submit"
          disabled={loading}
          className="btn-primary w-full bg-gradient-to-r from-blue-500 to-purple-500 text-white py-3 rounded-lg font-semibold hover:from-blue-600 hover:to-purple-600 disabled:opacity-50"
        >
          {loading ? 'Creating Account...' : 'Create Account'}
        </button>
      </form>

      <SocialButtons text="Or sign up with" />

      <p className="text-center mt-6 text-gray-600 dark:text-gray-300">
        Already have an account?{" "}
        <button
          onClick={onSwitch}
          className="text-blue-600 font-semibold hover:underline"
        >
          Sign in
        </button>
      </p>
    </div>
  );
}
