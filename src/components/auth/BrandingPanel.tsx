// components/auth/BrandingPanel.tsx
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import {
  faHeart,
  faShieldAlt,
  faBrain,
  faUsers,
} from "@fortawesome/free-solid-svg-icons";

const colorClasses: { [key: string]: { bg: string; text: string } } = {
  blue: {
    bg: "bg-blue-100 dark:bg-blue-900/50",
    text: "text-blue-500 dark:text-blue-400",
  },
  purple: {
    bg: "bg-purple-100 dark:bg-purple-900/50",
    text: "text-purple-500 dark:text-purple-400",
  },
  green: {
    bg: "bg-green-100 dark:bg-green-900/50",
    text: "text-green-500 dark:text-green-400",
  },
};

const FeatureItem = ({ icon, color, title, children }: any) => {
  const { bg, text } = colorClasses[color] || { bg: "", text: "" };
  return (
    <div className="flex items-start space-x-3">
      <div
        className={`w-10 h-10 rounded-full flex items-center justify-center flex-shrink-0 ${bg}`}
      >
        <FontAwesomeIcon icon={icon} className={text} />
      </div>
      <div>
        <h3 className="font-semibold text-gray-800 dark:text-gray-100">{title}</h3>
        <p className="text-sm text-gray-600 dark:text-gray-400">{children}</p>
      </div>
    </div>
  );
};

export default function BrandingPanel() {
  return (
    <div className="hidden lg:flex lg:w-1/2 p-12 flex-col justify-between text-gray-800 dark:text-gray-100">
      <div>
        <div className="flex items-center space-x-3 mb-8">
          <div className="w-12 h-12 bg-gradient-to-br from-blue-400 to-purple-500 rounded-full flex items-center justify-center">
            <FontAwesomeIcon icon={faHeart} className="text-white text-2xl" />
          </div>
          <h1 className="text-3xl font-bold">Solace.ai</h1>
        </div>
        <h2 className="text-4xl font-bold mb-4">
          Your Mental Health Companion
        </h2>
        <p className="text-gray-600 dark:text-gray-300 mb-8">
          Join thousands of users who have improved their mental well-being with
          our AI-powered support system.
        </p>

        <div className="space-y-4">
          <FeatureItem icon={faShieldAlt} color="blue" title="Secure & Private">
            Your data is encrypted and never shared
          </FeatureItem>
          <FeatureItem icon={faBrain} color="purple" title="AI-Powered Support">
            24/7 assistance from our mental health AI
          </FeatureItem>
          <FeatureItem
            icon={faUsers}
            color="green"
            title="Professional Network"
          >
            Connect with licensed therapists
          </FeatureItem>
        </div>
      </div>

      <div className="mt-8">
        <p className="text-sm text-gray-600 dark:text-gray-400">
          © 2025 Solace.ai. All rights reserved.
        </p>
      </div>
    </div>
  );
}