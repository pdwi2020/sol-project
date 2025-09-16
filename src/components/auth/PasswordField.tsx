// components/auth/PasswordField.tsx
"use client";
import { useState } from "react";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faEye, faEyeSlash } from "@fortawesome/free-solid-svg-icons";

type PasswordFieldProps = {
  placeholder: string;
};

export default function PasswordField({ placeholder }: PasswordFieldProps) {
  const [isVisible, setIsVisible] = useState(false);

  const toggleVisibility = () => setIsVisible(!isVisible);

  return (
    <div className="relative">
      <input
        type={isVisible ? "text" : "password"}
        className="form-input w-full px-4 py-3 rounded-lg border border-white/30 bg-white/20 dark:border-white/20 dark:bg-white/10 focus:outline-none focus:border-blue-400 transition-colors placeholder-gray-500 dark:placeholder-gray-400"
        placeholder={placeholder}
        required
      />
      <button
        type="button"
        className="absolute right-3 top-1/2 transform -translate-y-1/2 text-gray-500 dark:text-gray-400"
        onClick={toggleVisibility}
      >
        <FontAwesomeIcon icon={isVisible ? faEyeSlash : faEye} />
      </button>
    </div>
  );
}