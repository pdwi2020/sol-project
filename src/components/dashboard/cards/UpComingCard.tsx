// components/dashboard/cards/UpcomingCard.tsx
import GlassCard from "../ui/GlassCard";

// Data can be fetched from an API in a real app
const appointments = [
  {
    name: "Dr. McCoy",
    role: "Psychotherapist",
    time: "12:00",
    date: "Today",
    initial: "M",
  },
  {
    name: "Darlene Robertson",
    role: "Family therapist",
    time: "18:30",
    date: "24 Aug",
    initial: "R",
  },
  {
    name: "Dr. McCoy",
    role: "Psychotherapist",
    time: "12:00",
    date: "28 Aug",
    initial: "M",
  },
];

export default function UpcomingCard() {
  return (
    <GlassCard className="md:col-span-2 xl:col-span-1 xl:row-span-2 flex flex-col">
      <p className="font-semibold text-gray-600 dark:text-gray-300">Upcoming</p>
      {/* Calendar part can be made dynamic later */}
      <div className="my-4 flex justify-between text-sm text-center">
        <div className="flex flex-col items-center gap-y-1">
          <span className="text-gray-400 dark:text-gray-500">Mo</span>
          <span className="font-semibold">21</span>
        </div>
        <div className="flex flex-col items-center gap-y-1">
          <span className="text-gray-400 dark:text-gray-500">Tu</span>
          <span className="font-semibold">22</span>
        </div>
        <div className="flex flex-col items-center gap-y-1 text-blue-600 dark:text-blue-400 bg-blue-100 dark:bg-blue-900/50 rounded-lg px-2 py-1">
          <span className="font-semibold">We</span>
          <span className="font-bold">23</span>
        </div>
        <div className="flex flex-col items-center gap-y-1">
          <span className="text-gray-400 dark:text-gray-500">Th</span>
          <span className="font-semibold">24</span>
        </div>
        <div className="flex flex-col items-center gap-y-1">
          <span className="text-gray-400 dark:text-gray-500">Fr</span>
          <span className="font-semibold">25</span>
        </div>
        <div className="flex flex-col items-center gap-y-1">
          <span className="text-gray-400 dark:text-gray-500">Sa</span>
          <span className="font-semibold">26</span>
        </div>
        <div className="flex flex-col items-center gap-y-1">
          <span className="text-gray-400 dark:text-gray-500">Su</span>
          <span className="font-semibold">27</span>
        </div>
      </div>

      <div className="space-y-4 flex-1">
        {appointments.map((appt, index) => (
          <div key={index} className="flex items-center gap-x-3">
            <img
              src={`https://placehold.co/40x40/e2e8f0/64748b?text=${appt.initial}`}
              className="w-10 h-10 rounded-full"
              alt=""
            />
            <div>
              <p className="font-semibold">{appt.name}</p>
              <p className="text-xs text-gray-500 dark:text-gray-400">{appt.role}</p>
            </div>
            <div className="ml-auto text-right">
              <p className="font-semibold text-sm">{appt.time}</p>
              <p className="text-xs text-gray-500 dark:text-gray-400">{appt.date}</p>
            </div>
          </div>
        ))}
      </div>
      <button className="w-full mt-4 bg-gray-800 dark:bg-slate-200 text-white dark:text-slate-900 py-3 rounded-lg font-semibold hover:bg-gray-700 dark:hover:bg-slate-300 transition-colors">
        Schedule a new consultation
      </button>
    </GlassCard>
  );
}