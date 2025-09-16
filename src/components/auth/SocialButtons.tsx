// components/auth/SocialButtons.tsx
"use client";

import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import {
  faGoogle,
  faFacebook,
  faApple,
} from "@fortawesome/free-brands-svg-icons";

const SocialButton = ({
  icon,
  providerName,
}: {
  icon: any;
  providerName: string;
}) => (
  <button
    aria-label={`Continue with ${providerName}`}
    className="social-btn glass-card w-full py-2 rounded-lg hover:bg-white/50 dark:hover:bg-white/20 transition-all"
    onClick={() => alert(`Signing in with ${providerName}`)}
  >
    <FontAwesomeIcon
      icon={icon}
      className={`text-xl ${
        providerName === "google"
          ? "text-red-500"
          : providerName === "facebook"
          ? "text-blue-600"
          : "text-gray-800 dark:text-gray-200"
      }`}
    />
  </button>
);

export default function SocialButtons({ text }: { text: string }) {
  return (
    <div className="mt-6">
      <div className="relative flex items-center py-2">
        <div className="flex-grow border-t border-gray-300 dark:border-gray-600"></div>
        <span className="flex-shrink mx-4 text-gray-500 dark:text-gray-400 text-sm">{text}</span>
        <div className="flex-grow border-t border-gray-300 dark:border-gray-600"></div>
      </div>
      <div className="mt-4 grid grid-cols-3 gap-3">
        <SocialButton icon={faGoogle} providerName="google" />
        <SocialButton icon={faFacebook} providerName="facebook" />
        <SocialButton icon={faApple} providerName="apple" />
      </div>
    </div>
  );
}