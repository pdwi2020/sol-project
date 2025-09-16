// components/dashboard/cards/UpcomingCard.tsx
import GlassCard from "../ui/GlassCard";
import { useAppointments } from "@/hooks/useAppointments";

function formatDate(date: any): string {
  if (!date) return '';
  const appointmentDate = typeof date.toDate === 'function' ? date.toDate() : new Date(date);
  const today = new Date();
  const tomorrow = new Date(today);
  tomorrow.setDate(tomorrow.getDate() + 1);
  
  if (appointmentDate.toDateString() === today.toDateString()) {
    return 'Today';
  } else if (appointmentDate.toDateString() === tomorrow.toDateString()) {
    return 'Tomorrow';
  } else {
    return appointmentDate.toLocaleDateString('en-US', { month: 'short', day: 'numeric' });
  }
}

export default function UpcomingCard() {
  const { appointments, loading, error } = useAppointments();

  if (error) {
    return (
      <GlassCard className="md:col-span-2 xl:col-span-1 xl:row-span-2 flex flex-col">
        <p className="font-semibold text-gray-600 dark:text-gray-300">Upcoming</p>
        <p className="text-sm text-red-500 mt-2">Could not load appointments</p>
      </GlassCard>
    );
  }

  if (loading) {
    return (
      <GlassCard className="md:col-span-2 xl:col-span-1 xl:row-span-2 flex flex-col">
        <p className="font-semibold text-gray-600 dark:text-gray-300">Upcoming</p>
        <div className="mt-4 space-y-4 animate-pulse">
          <div className="h-12 bg-gray-200 dark:bg-gray-700 rounded"></div>
          <div className="h-12 bg-gray-200 dark:bg-gray-700 rounded"></div>
        </div>
      </GlassCard>
    );
  }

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
        {appointments.slice(0, 3).map((appt, index) => (
          <div key={appt.id || index} className="flex items-center gap-x-3">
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
              <p className="text-xs text-gray-500 dark:text-gray-400">{formatDate(appt.date)}</p>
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