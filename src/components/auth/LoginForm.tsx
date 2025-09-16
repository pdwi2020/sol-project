// components/auth/LoginForm.tsx
"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useEffect } from "react"; // Import useEffect
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faEnvelope, faSpinner } from "@fortawesome/free-solid-svg-icons";
import PasswordField from "./PasswordField";
import SocialButtons from "./SocialButtons";
import { useAuth } from "@/hooks/useAuth"; // Import the new hook

export default function LoginForm({ onSwitch }: { onSwitch: () => void }) {
  const router = useRouter();
  const { user, loading } = useAuth(); // Use our hook

  // This effect runs when the 'user' object changes.
  useEffect(() => {
    // When the anonymous sign-in is complete, the user object will exist.
    // We then redirect the user to the main chat application.
    if (user) {
      router.push("/chat");
    }
  }, [user, router]);

  const handleLogin = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    // The form submission doesn't need to do anything itself.
    // The useAuth hook handles the sign-in, and the useEffect handles the redirect.
    // This just prevents the page from reloading.
  };

  return (
    <div className="w-full glass-card rounded-2xl p-8">
      <div className="text-center mb-8">
        <h1 className="text-3xl font-bold mb-2 text-gray-800 dark:text-gray-100">Welcome Back</h1>
        <p className="text-gray-600 dark:text-gray-300">Sign in to continue your journey</p>
      </div>

      <form onSubmit={handleLogin} className="text-left">
        <div className="mb-4">
          <label htmlFor="login-email" className="block text-sm font-medium mb-2 text-gray-800 dark:text-gray-100">
            Email Address
          </label>
          <div className="relative">
            <input id="login-email" type="email" className="form-input" placeholder="you@example.com" required />
            <FontAwesomeIcon icon={faEnvelope} className="absolute right-3 top-1/2 transform -translate-y-1/2 text-gray-500 dark:text-gray-400" />
          </div>
        </div>

        <div className="mb-6">
          <label className="block text-sm font-medium mb-2 text-gray-800 dark:text-gray-100">
            Password
          </label>
          <PasswordField placeholder="••••••••" />
        </div>

        <div className="flex items-center justify-between mb-6">
          <label className="flex items-center">
            <input type="checkbox" className="w-5 h-5 rounded border-gray-300 dark:border-gray-600 text-blue-600 focus:ring-blue-500" />
            <span className="ml-2 text-sm text-gray-800 dark:text-gray-100">Remember me</span>
          </label>
          <Link href="#" className="text-sm text-blue-600 hover:underline font-semibold">
            Forgot password?
          </Link>
        </div>

        <button type="submit" disabled={loading} className="btn-primary w-full py-3 rounded-lg font-semibold disabled:opacity-50 flex items-center justify-center">
          {loading ? <FontAwesomeIcon icon={faSpinner} spin /> : "Sign In"}
        </button>
      </form>

      <SocialButtons text="Or continue with" />

      <p className="text-center mt-6 text-gray-600 dark:text-gray-300">
        Don&apos;t have an account?{" "}
        <button onClick={onSwitch} className="text-blue-600 font-semibold hover:underline">
          Sign up
        </button>
      </p>
    </div>
  );
}
