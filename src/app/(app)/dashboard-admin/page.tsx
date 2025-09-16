// app/(app)/dashboard-admin/page.tsx
"use client";
import { useState } from "react";
import Header from "@/components/dashboard/Header";
import { DashboardDataManager, type SampleExercise, type SampleResource, type SampleAppointment } from "@/lib/dashboardData";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faEdit, faTrash, faPlus, faRefresh } from "@fortawesome/free-solid-svg-icons";

interface DataSection {
  id: string;
  title: string;
  description: string;
  data: any;
}

export default function DashboardAdminPage() {
  const [activeSection, setActiveSection] = useState('overview');
  const [dataSections, setDataSections] = useState<DataSection[]>([
    {
      id: 'overview',
      title: 'Dashboard Overview',
      description: 'Summary of all dashboard metrics and components',
      data: DashboardDataManager.getDashboardSummary()
    },
    {
      id: 'sessions',
      title: 'Session Analytics',
      description: 'Manage session counts and progress metrics',
      data: DashboardDataManager.getSampleSessionAnalytics()
    },
    {
      id: 'goals',
      title: 'Goals & Progress',
      description: 'Configure goals and completion statistics',
      data: DashboardDataManager.getSampleGoalsStats()
    },
    {
      id: 'exercises',
      title: 'Exercises',
      description: 'Manage therapeutic exercises and progress tracking',
      data: DashboardDataManager.getSampleExercises()
    },
    {
      id: 'resources',
      title: 'Educational Resources',
      description: 'Configure educational content and engagement metrics',
      data: DashboardDataManager.getSampleResources()
    },
    {
      id: 'appointments',
      title: 'Appointments',
      description: 'Manage upcoming appointments and schedules',
      data: DashboardDataManager.getSampleAppointments()
    },
    {
      id: 'emotional',
      title: 'Emotional State',
      description: 'Configure emotional state tracking and analytics',
      data: DashboardDataManager.getSampleEmotionalData()
    },
    {
      id: 'profile',
      title: 'User Profile',
      description: 'Manage user profile information and preferences',
      data: DashboardDataManager.getSampleUserProfile()
    }
  ]);

  const refreshData = () => {
    // Refresh all data sections
    setDataSections(prev => prev.map(section => {
      switch(section.id) {
        case 'overview':
          return { ...section, data: DashboardDataManager.getDashboardSummary() };
        case 'sessions':
          return { ...section, data: DashboardDataManager.getSampleSessionAnalytics() };
        case 'goals':
          return { ...section, data: DashboardDataManager.getSampleGoalsStats() };
        case 'exercises':
          return { ...section, data: DashboardDataManager.getSampleExercises() };
        case 'resources':
          return { ...section, data: DashboardDataManager.getSampleResources() };
        case 'appointments':
          return { ...section, data: DashboardDataManager.getSampleAppointments() };
        case 'emotional':
          return { ...section, data: DashboardDataManager.getSampleEmotionalData() };
        case 'profile':
          return { ...section, data: DashboardDataManager.getSampleUserProfile() };
        default:
          return section;
      }
    }));
  };

  const renderDataContent = (section: DataSection) => {
    const { data } = section;
    
    switch(section.id) {
      case 'overview':
        return (
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            {Object.entries(data).map(([key, value]) => (
              <div key={key} className="glass-card rounded-lg p-4">
                <p className="text-sm text-gray-500 dark:text-gray-400 capitalize">
                  {key.replace(/([A-Z])/g, ' $1').toLowerCase()}
                </p>
                <p className="text-2xl font-bold mt-1">{String(value)}</p>
              </div>
            ))}
          </div>
        );
      
      case 'exercises':
        return (
          <div className="space-y-4">
            {(data as SampleExercise[]).map((exercise) => (
              <div key={exercise.id} className="glass-card rounded-lg p-4 flex items-center justify-between">
                <div className="flex-1">
                  <h3 className="font-semibold">{exercise.name}</h3>
                  <p className="text-sm text-gray-500 dark:text-gray-400">
                    {exercise.category} • {exercise.progress}% • {exercise.time_spent}
                  </p>
                </div>
                <div className="flex items-center gap-2">
                  <button className="p-2 text-blue-500 hover:bg-blue-100 dark:hover:bg-blue-900/20 rounded">
                    <FontAwesomeIcon icon={faEdit} className="text-sm" />
                  </button>
                  <button className="p-2 text-red-500 hover:bg-red-100 dark:hover:bg-red-900/20 rounded">
                    <FontAwesomeIcon icon={faTrash} className="text-sm" />
                  </button>
                </div>
              </div>
            ))}
          </div>
        );
      
      case 'appointments':
        return (
          <div className="space-y-4">
            {(data as SampleAppointment[]).map((appointment) => (
              <div key={appointment.id} className="glass-card rounded-lg p-4 flex items-center justify-between">
                <div className="flex-1">
                  <h3 className="font-semibold">{appointment.name}</h3>
                  <p className="text-sm text-gray-500 dark:text-gray-400">
                    {appointment.role} • {appointment.time} • {appointment.date.toLocaleDateString()}
                  </p>
                </div>
                <div className="flex items-center gap-2">
                  <span className={`px-2 py-1 rounded text-xs font-medium ${
                    appointment.status === 'confirmed' ? 'bg-green-100 text-green-800 dark:bg-green-900/20 dark:text-green-400' :
                    'bg-yellow-100 text-yellow-800 dark:bg-yellow-900/20 dark:text-yellow-400'
                  }`}>
                    {appointment.status}
                  </span>
                  <button className="p-2 text-blue-500 hover:bg-blue-100 dark:hover:bg-blue-900/20 rounded">
                    <FontAwesomeIcon icon={faEdit} className="text-sm" />
                  </button>
                </div>
              </div>
            ))}
          </div>
        );
      
      case 'sessions':
        return (
          <div className="glass-card rounded-lg p-6">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <div className="text-center">
                <p className="text-3xl font-bold text-blue-500">{data.count}</p>
                <p className="text-sm text-gray-500 dark:text-gray-400">Total Sessions</p>
              </div>
              <div className="text-center">
                <p className={`text-3xl font-bold ${
                  data.change_percent >= 0 ? 'text-green-500' : 'text-red-500'
                }`}>
                  {data.change_percent >= 0 ? '+' : ''}{data.change_percent}%
                </p>
                <p className="text-sm text-gray-500 dark:text-gray-400">Change</p>
              </div>
              <div className="text-center">
                <p className="text-xl font-semibold text-gray-700 dark:text-gray-300 capitalize">{data.period}</p>
                <p className="text-sm text-gray-500 dark:text-gray-400">Period</p>
              </div>
            </div>
          </div>
        );
      
      case 'goals':
        return (
          <div className="glass-card rounded-lg p-6">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <div className="text-center">
                <p className="text-3xl font-bold text-green-500">{data.completed}</p>
                <p className="text-sm text-gray-500 dark:text-gray-400">Completed Goals</p>
              </div>
              <div className="text-center">
                <p className="text-3xl font-bold text-blue-500">{data.total}</p>
                <p className="text-sm text-gray-500 dark:text-gray-400">Total Goals</p>
              </div>
              <div className="text-center">
                <p className="text-3xl font-bold text-purple-500">{data.progress_percentage}%</p>
                <p className="text-sm text-gray-500 dark:text-gray-400">Progress</p>
              </div>
            </div>
          </div>
        );
      
      case 'resources':
        const resourceData = data as { resources: SampleResource[], stats: { total: number, change_percent: number } };
        return (
          <div className="space-y-6">
            <div className="glass-card rounded-lg p-4">
              <h3 className="font-semibold mb-4">Resource Statistics</h3>
              <div className="grid grid-cols-2 gap-4">
                <div className="text-center">
                  <p className="text-2xl font-bold text-blue-500">{resourceData.stats.total}</p>
                  <p className="text-sm text-gray-500 dark:text-gray-400">Total Resources</p>
                </div>
                <div className="text-center">
                  <p className={`text-2xl font-bold ${
                    resourceData.stats.change_percent >= 0 ? 'text-green-500' : 'text-red-500'
                  }`}>
                    {resourceData.stats.change_percent >= 0 ? '+' : ''}{resourceData.stats.change_percent}%
                  </p>
                  <p className="text-sm text-gray-500 dark:text-gray-400">Change</p>
                </div>
              </div>
            </div>
            <div className="space-y-4">
              <h3 className="font-semibold">Individual Resources</h3>
              {resourceData.resources.map((resource) => (
                <div key={resource.id} className="glass-card rounded-lg p-4 flex items-center justify-between">
                  <div className="flex-1">
                    <h4 className="font-semibold">{resource.title}</h4>
                    <p className="text-sm text-gray-500 dark:text-gray-400">
                      {resource.category} • {resource.engagement_count} engagements
                    </p>
                  </div>
                  <div className="flex items-center gap-2">
                    <div className="p-2 bg-blue-100 dark:bg-blue-900/50 rounded-lg">
                      <span className="text-blue-500 dark:text-blue-400 font-bold">
                        {resource.icon === 'wind' ? '💨' : resource.icon === 'brain' ? '🧠' : resource.icon === 'moon' ? '🌙' : '📚'}
                      </span>
                    </div>
                    <button className="p-2 text-blue-500 hover:bg-blue-100 dark:hover:bg-blue-900/20 rounded">
                      <FontAwesomeIcon icon={faEdit} className="text-sm" />
                    </button>
                    <button className="p-2 text-red-500 hover:bg-red-100 dark:hover:bg-red-900/20 rounded">
                      <FontAwesomeIcon icon={faTrash} className="text-sm" />
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        );
      
      case 'emotional':
        const emotionalData = data as { data: any[], average_sentiment: number, period: string };
        return (
          <div className="space-y-6">
            <div className="glass-card rounded-lg p-6">
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                <div className="text-center">
                  <p className={`text-3xl font-bold ${
                    emotionalData.average_sentiment > 0.3 ? 'text-green-500' :
                    emotionalData.average_sentiment < -0.3 ? 'text-red-500' : 'text-yellow-500'
                  }`}>
                    {emotionalData.average_sentiment.toFixed(2)}
                  </p>
                  <p className="text-sm text-gray-500 dark:text-gray-400">Average Sentiment</p>
                </div>
                <div className="text-center">
                  <p className="text-3xl font-bold text-blue-500">{emotionalData.data.length}</p>
                  <p className="text-sm text-gray-500 dark:text-gray-400">Data Points</p>
                </div>
                <div className="text-center">
                  <p className="text-xl font-semibold text-gray-700 dark:text-gray-300 capitalize">{emotionalData.period}</p>
                  <p className="text-sm text-gray-500 dark:text-gray-400">Period</p>
                </div>
              </div>
            </div>
            <div className="glass-card rounded-lg p-4">
              <h3 className="font-semibold mb-4">Recent Emotional States</h3>
              <div className="space-y-2">
                {emotionalData.data.slice(-5).map((point, index) => (
                  <div key={index} className="flex items-center justify-between text-sm">
                    <span className="text-gray-500 dark:text-gray-400">
                      {new Date(point.timestamp).toLocaleDateString()}
                    </span>
                    <div className="flex items-center gap-2">
                      <span className={`font-medium ${
                        point.sentiment > 0.3 ? 'text-green-500' :
                        point.sentiment < -0.3 ? 'text-red-500' : 'text-yellow-500'
                      }`}>
                        {point.state}
                      </span>
                      <span className="text-xs text-gray-400">({point.sentiment.toFixed(2)})</span>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        );
      
      case 'profile':
        return (
          <div className="glass-card rounded-lg p-6">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div>
                <h3 className="font-semibold mb-4">User Information</h3>
                <div className="space-y-3">
                  <div>
                    <label className="text-sm text-gray-500 dark:text-gray-400">Name</label>
                    <p className="font-medium">{data.name}</p>
                  </div>
                  <div>
                    <label className="text-sm text-gray-500 dark:text-gray-400">Email</label>
                    <p className="font-medium">{data.email}</p>
                  </div>
                  <div>
                    <label className="text-sm text-gray-500 dark:text-gray-400">Bio</label>
                    <p className="font-medium">{data.bio || 'No bio provided'}</p>
                  </div>
                  <div>
                    <label className="text-sm text-gray-500 dark:text-gray-400">Join Date</label>
                    <p className="font-medium">{new Date(data.joinDate).toLocaleDateString()}</p>
                  </div>
                </div>
              </div>
              <div>
                <h3 className="font-semibold mb-4">Preferences</h3>
                <div className="space-y-3">
                  <div>
                    <label className="text-sm text-gray-500 dark:text-gray-400">Theme</label>
                    <p className="font-medium capitalize">{data.preferences.theme}</p>
                  </div>
                  <div>
                    <label className="text-sm text-gray-500 dark:text-gray-400">Notifications</label>
                    <div className="mt-1 space-y-1">
                      <p className="text-sm">Email: {data.preferences.notifications.email ? '✅' : '❌'}</p>
                      <p className="text-sm">Push: {data.preferences.notifications.push ? '✅' : '❌'}</p>
                      <p className="text-sm">Weekly Summary: {data.preferences.notifications.weekly_summary ? '✅' : '❌'}</p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        );
      
      default:
        return (
          <div className="glass-card rounded-lg p-6">
            <pre className="text-sm overflow-auto">
              {JSON.stringify(data, null, 2)}
            </pre>
          </div>
        );
    }
  };

  const activeData = dataSections.find(section => section.id === activeSection);

  return (
    <div className="p-4 sm:p-6 lg:p-8">
      <Header userName="Admin" title="Dashboard Data Management" />
      
      <div className="flex flex-col lg:flex-row gap-6">
        {/* Sidebar */}
        <div className="lg:w-1/4">
          <div className="glass-card rounded-2xl p-4">
            <div className="flex items-center justify-between mb-4">
              <h3 className="font-semibold">Data Sections</h3>
              <button 
                onClick={refreshData}
                className="p-2 text-blue-500 hover:bg-blue-100 dark:hover:bg-blue-900/20 rounded"
                title="Refresh all data"
              >
                <FontAwesomeIcon icon={faRefresh} className="text-sm" />
              </button>
            </div>
            <nav className="space-y-2">
              {dataSections.map((section) => (
                <button
                  key={section.id}
                  onClick={() => setActiveSection(section.id)}
                  className={`w-full text-left p-3 rounded-lg transition-colors ${
                    activeSection === section.id
                      ? 'bg-blue-500 text-white'
                      : 'hover:bg-gray-100 dark:hover:bg-gray-800'
                  }`}
                >
                  <div className="font-medium">{section.title}</div>
                  <div className="text-xs opacity-75 mt-1">{section.description}</div>
                </button>
              ))}
            </nav>
          </div>
        </div>

        {/* Main Content */}
        <div className="lg:w-3/4">
          {activeData && (
            <div className="space-y-6">
              <div className="flex items-center justify-between">
                <div>
                  <h2 className="text-2xl font-bold">{activeData.title}</h2>
                  <p className="text-gray-500 dark:text-gray-400 mt-1">{activeData.description}</p>
                </div>
                <button className="flex items-center gap-2 px-4 py-2 bg-blue-500 text-white rounded-lg hover:bg-blue-600 transition-colors">
                  <FontAwesomeIcon icon={faPlus} className="text-sm" />
                  Add New
                </button>
              </div>
              
              {renderDataContent(activeData)}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}