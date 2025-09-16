// components/dashboard/cards/UrgentSupportCard.tsx
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faSpa } from "@fortawesome/free-solid-svg-icons";

export default function UrgentSupportCard() {
  return (
    <div className="bg-gradient-to-br from-blue-400 to-cyan-400 text-white rounded-2xl p-6 relative overflow-hidden flex flex-col">
      <h3 className="font-bold text-lg">Urgent Support</h3>
      <p className="text-sm mt-1 max-w-xs">
        Quick access to crisis hotlines when you need immediate help.
      </p>
      <div className="flex-1"></div>
      <button className="glass-button font-semibold py-2 px-4 rounded-lg w-fit mt-4">
        Get help now
      </button>
      <div className="absolute -bottom-4 -right-4 w-32 h-auto opacity-70">
        <FontAwesomeIcon icon={faSpa} className="text-8xl" />
      </div>
    </div>
  );
}
