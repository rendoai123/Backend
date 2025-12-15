import { useEffect } from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import { useAuth } from '@/contexts/AuthContext';
import { DashboardLayout } from '@/components/dashboard/DashboardLayout';
import { KPICard } from '@/components/dashboard/KPICard';
import { AnomalyChart } from '@/components/dashboard/AnomalyChart';
import { ForecastChart } from '@/components/dashboard/ForecastChart';
import { RealTimeMetrics } from '@/components/dashboard/RealTimeMetrics';
import { InteractiveDemo } from '@/components/dashboard/InteractiveDemo';
import AnalyticsPage from '@/pages/dashboard/AnalyticsPage';
import UsersPage from '@/pages/dashboard/UsersPage';
import ReportsPage from '@/pages/dashboard/ReportsPage';
import SettingsPage from '@/pages/dashboard/SettingsPage';
import { 
  DollarSign, 
  Users, 
  Activity, 
  TrendingUp,
  Zap
} from 'lucide-react';

const kpis = [
  { title: 'Total Revenue', value: 128540, prefix: '$', change: 12.5, icon: DollarSign },
  { title: 'Active Users', value: 24892, change: 8.2, icon: Users },
  { title: 'AI Insights', value: 1847, change: 23.1, icon: Zap },
  { title: 'Accuracy Rate', value: 98.7, suffix: '%', decimals: 1, change: 2.3, icon: Activity },
  { title: 'Growth Score', value: 847, change: -4.2, icon: TrendingUp },
];

function DashboardHome() {
  return (
    <div className="space-y-6">
      {/* KPI Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5 gap-4">
        {kpis.map((kpi, index) => (
          <KPICard key={kpi.title} {...kpi} index={index} />
        ))}
      </div>

      {/* Charts Row */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <AnomalyChart />
        <ForecastChart />
      </div>

      {/* Bottom Row */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <RealTimeMetrics />
        <InteractiveDemo />
      </div>
    </div>
  );
}

export default function Dashboard() {
  const { isAuthenticated } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();

  useEffect(() => {
    if (!isAuthenticated) {
      navigate('/auth/signin');
    }
  }, [isAuthenticated, navigate]);

  if (!isAuthenticated) {
    return null;
  }

  const renderContent = () => {
    switch (location.pathname) {
      case '/dashboard/analytics':
        return <AnalyticsPage />;
      case '/dashboard/users':
        return <UsersPage />;
      case '/dashboard/reports':
        return <ReportsPage />;
      case '/dashboard/settings':
        return <SettingsPage />;
      default:
        return <DashboardHome />;
    }
  };

  return (
    <DashboardLayout>
      {renderContent()}
    </DashboardLayout>
  );
}