// src/lib/dashboardData.ts
"use client";
import { useAuth } from '@/hooks/useAuth';

// Sample data interfaces
export interface SampleSessionAnalytics {
  count: number;
  change_percent: number;
  period: string;
}

export interface SampleGoalsStats {
  total: number;
  completed: number;
  progress_percentage: number;
}

export interface SampleExercise {
  id: string;
  name: string;
  category: string;
  progress: number;
  time_spent: string;
  sessions_completed: number;
  home_sessions: number;
}

export interface SampleResource {
  id: string;
  title: string;
  category: string;
  icon: string;
  engagement_count: number;
}

export interface SampleAppointment {
  id: string;
  name: string;
  role: string;
  time: string;
  date: Date;
  initial: string;
  status: string;
}

export interface SampleEmotionalData {
  timestamp: Date;
  sentiment: number;
  state: string;
}

export interface SampleRecentSession {
  id: string;
  title: string;
  therapist: string;
  duration: string;
  date: Date;
}

// Centralized dashboard data
export class DashboardDataManager {
  // Session Analytics Data
  static getSampleSessionAnalytics(): SampleSessionAnalytics {
    return {
      count: 12,
      change_percent: 15.3,
      period: 'month'
    };
  }

  // Goals Progress Data
  static getSampleGoalsStats(): SampleGoalsStats {
    return {
      total: 8,
      completed: 5,
      progress_percentage: 62
    };
  }

  // Exercises Data
  static getSampleExercises(): SampleExercise[] {
    return [
      {
        id: 'ex1',
        name: 'Daily Mindfulness',
        category: 'Meditation',
        progress: 85,
        time_spent: '24h 15min',
        sessions_completed: 18,
        home_sessions: 5
      },
      {
        id: 'ex2',
        name: 'Gratitude Journal',
        category: 'Positive thinking',
        progress: 92,
        time_spent: '6h 32min',
        sessions_completed: 16,
        home_sessions: 3
      },
      {
        id: 'ex3',
        name: 'Breathing Techniques',
        category: 'Anxiety Management',
        progress: 67,
        time_spent: '11h 40min',
        sessions_completed: 12,
        home_sessions: 0
      },
      {
        id: 'ex4',
        name: 'Progressive Muscle Relaxation',
        category: 'Stress Relief',
        progress: 78,
        time_spent: '8h 22min',
        sessions_completed: 9,
        home_sessions: 2
      }
    ];
  }

  // Educational Resources Data
  static getSampleResources(): { resources: SampleResource[], stats: { total: number, change_percent: number } } {
    return {
      resources: [
        {
          id: 'res1',
          title: 'Understanding Anxiety Triggers',
          category: 'anxiety_management',
          icon: 'brain',
          engagement_count: 156
        },
        {
          id: 'res2',
          title: 'Breathing and Meditation Techniques',
          category: 'mindfulness',
          icon: 'wind',
          engagement_count: 203
        },
        {
          id: 'res3',
          title: 'Building Healthy Sleep Habits',
          category: 'wellness',
          icon: 'moon',
          engagement_count: 89
        },
        {
          id: 'res4',
          title: 'Coping with Academic Pressure',
          category: 'stress_management',
          icon: 'book',
          engagement_count: 134
        }
      ],
      stats: {
        total: 28,
        change_percent: 8.2
      }
    };
  }

  // Appointments Data
  static getSampleAppointments(): SampleAppointment[] {
    const today = new Date();
    const tomorrow = new Date(today);
    tomorrow.setDate(tomorrow.getDate() + 1);
    const nextWeek = new Date(today);
    nextWeek.setDate(nextWeek.getDate() + 7);

    return [
      {
        id: 'app1',
        name: 'Dr. Sarah McCoy',
        role: 'Clinical Psychologist',
        time: '2:00 PM',
        date: today,
        initial: 'S',
        status: 'confirmed'
      },
      {
        id: 'app2',
        name: 'Dr. Rajesh Kumar',
        role: 'Psychiatrist',
        time: '10:30 AM',
        date: tomorrow,
        initial: 'R',
        status: 'confirmed'
      },
      {
        id: 'app3',
        name: 'Priya Sharma',
        role: 'Family Therapist',
        time: '4:15 PM',
        date: nextWeek,
        initial: 'P',
        status: 'pending'
      }
    ];
  }

  // Emotional State Data
  static getSampleEmotionalData(period: string = 'week'): { data: SampleEmotionalData[], average_sentiment: number, period: string } {
    const now = new Date();
    const data: SampleEmotionalData[] = [];
    
    const days = period === 'week' ? 7 : period === 'month' ? 30 : 365;
    
    for (let i = days - 1; i >= 0; i--) {
      const date = new Date(now);
      date.setDate(date.getDate() - i);
      
      // Generate realistic sentiment data with some trends
      const baseSentiment = Math.sin(i * 0.1) * 0.3; // Base wave
      const noise = (Math.random() - 0.5) * 0.4; // Random variation
      const sentiment = Math.max(-1, Math.min(1, baseSentiment + noise));
      
      data.push({
        timestamp: date,
        sentiment: parseFloat(sentiment.toFixed(2)),
        state: sentiment > 0.3 ? 'Positive' : sentiment < -0.3 ? 'Distressed' : 'Stable'
      });
    }
    
    const avgSentiment = data.reduce((sum, d) => sum + d.sentiment, 0) / data.length;
    
    return {
      data,
      average_sentiment: parseFloat(avgSentiment.toFixed(2)),
      period
    };
  }

  // Recent Sessions Data
  static getSampleRecentSessions(): SampleRecentSession[] {
    const sessions = [
      {
        id: 'sess1',
        title: 'Managing Academic Stress',
        therapist: 'Dr. Sarah McCoy',
        duration: '45min',
        date: new Date(Date.now() - 2 * 24 * 60 * 60 * 1000) // 2 days ago
      },
      {
        id: 'sess2',
        title: 'Family Communication Strategies',
        therapist: 'Priya Sharma',
        duration: '1h 7min',
        date: new Date(Date.now() - 5 * 24 * 60 * 60 * 1000) // 5 days ago
      },
      {
        id: 'sess3',
        title: 'Anxiety Coping Techniques',
        therapist: 'Dr. Rajesh Kumar',
        duration: '52min',
        date: new Date(Date.now() - 7 * 24 * 60 * 60 * 1000) // 1 week ago
      }
    ];
    
    return sessions;
  }

  // User Profile Data
  static getSampleUserProfile() {
    return {
      name: 'Arjun Patel',
      email: 'arjun.patel@example.com',
      bio: 'Computer Science student focusing on mental wellness and academic balance.',
      avatar_url: '',
      joinDate: new Date(Date.now() - 90 * 24 * 60 * 60 * 1000), // 3 months ago
      preferences: {
        theme: 'system',
        notifications: {
          email: true,
          push: true,
          weekly_summary: true
        }
      }
    };
  }

  // Notification Preferences
  static getSampleNotificationPreferences() {
    return {
      email: true,
      push: true,
      weekly_summary: true,
      appointment_reminders: true,
      progress_updates: false
    };
  }

  // Populate All Dashboard Data (for initial setup)
  static async populateAllDashboardData(userId: string) {
    // This could be expanded to actually write to Firebase/backend
    // For now, it returns all sample data for components to use
    return {
      sessionAnalytics: this.getSampleSessionAnalytics(),
      goalsStats: this.getSampleGoalsStats(),
      exercises: this.getSampleExercises(),
      resources: this.getSampleResources(),
      appointments: this.getSampleAppointments(),
      emotionalData: this.getSampleEmotionalData(),
      recentSessions: this.getSampleRecentSessions(),
      userProfile: this.getSampleUserProfile(),
      notificationPreferences: this.getSampleNotificationPreferences()
    };
  }

  // Get dashboard summary stats
  static getDashboardSummary() {
    return {
      totalSessions: 47,
      totalExercises: 4,
      totalGoals: 8,
      completedGoals: 5,
      upcomingAppointments: 3,
      weeklyProgress: 78,
      currentStreak: 12,
      wellnessScore: 8.4
    };
  }
}