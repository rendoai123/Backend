import { useState } from 'react';
import { motion } from 'framer-motion';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Progress } from '@/components/ui/progress';
import { 
  FileText, 
  Download, 
  Calendar, 
  Clock, 
  CheckCircle2, 
  AlertCircle,
  TrendingUp,
  Filter,
  Plus,
  Eye,
  Share2
} from 'lucide-react';
import { 
  LineChart, 
  Line, 
  XAxis, 
  YAxis, 
  CartesianGrid, 
  Tooltip, 
  ResponsiveContainer 
} from 'recharts';

const reportTrend = [
  { month: 'Jan', reports: 45 },
  { month: 'Feb', reports: 52 },
  { month: 'Mar', reports: 49 },
  { month: 'Apr', reports: 63 },
  { month: 'May', reports: 58 },
  { month: 'Jun', reports: 71 },
];

const reports = [
  { 
    id: 1, 
    title: 'Q4 Revenue Analysis', 
    type: 'Financial', 
    status: 'Completed', 
    date: '2024-01-15',
    progress: 100,
    aiScore: 96
  },
  { 
    id: 2, 
    title: 'User Engagement Report', 
    type: 'Analytics', 
    status: 'In Progress', 
    date: '2024-01-14',
    progress: 75,
    aiScore: 88
  },
  { 
    id: 3, 
    title: 'Market Trend Forecast', 
    type: 'Prediction', 
    status: 'Pending Review', 
    date: '2024-01-13',
    progress: 100,
    aiScore: 92
  },
  { 
    id: 4, 
    title: 'Customer Segmentation', 
    type: 'Analytics', 
    status: 'Completed', 
    date: '2024-01-12',
    progress: 100,
    aiScore: 94
  },
  { 
    id: 5, 
    title: 'Performance Benchmark', 
    type: 'Technical', 
    status: 'In Progress', 
    date: '2024-01-11',
    progress: 45,
    aiScore: 78
  },
  { 
    id: 6, 
    title: 'Competitor Analysis', 
    type: 'Research', 
    status: 'Pending', 
    date: '2024-01-10',
    progress: 0,
    aiScore: null
  },
];

const stats = [
  { label: 'Total Reports', value: '247', icon: FileText },
  { label: 'This Month', value: '32', icon: Calendar },
  { label: 'Avg. Time', value: '2.4h', icon: Clock },
  { label: 'AI Accuracy', value: '94.2%', icon: TrendingUp },
];

const CustomTooltip = ({ active, payload, label }: any) => {
  if (active && payload && payload.length) {
    return (
      <div className="bg-card border border-border rounded-lg p-3 shadow-xl glow-subtle">
        <p className="text-sm font-medium text-primary">{label}</p>
        <p className="text-sm text-muted-foreground">
          Reports: <span className="text-primary font-mono">{payload[0].value}</span>
        </p>
      </div>
    );
  }
  return null;
};

export default function ReportsPage() {
  const [selectedType, setSelectedType] = useState<string>('all');

  const getStatusConfig = (status: string) => {
    switch (status.toLowerCase()) {
      case 'completed':
        return { color: 'bg-primary text-primary-foreground', icon: CheckCircle2 };
      case 'in progress':
        return { color: 'bg-accent text-accent-foreground', icon: Clock };
      case 'pending review':
        return { color: 'bg-info text-primary-foreground', icon: AlertCircle };
      default:
        return { color: 'bg-muted text-muted-foreground', icon: Clock };
    }
  };

  const filteredReports = reports.filter(
    report => selectedType === 'all' || report.type.toLowerCase() === selectedType.toLowerCase()
  );

  return (
    <div className="space-y-6">
      {/* Stats */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        {stats.map((stat, index) => (
          <motion.div
            key={stat.label}
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: index * 0.1 }}
          >
            <Card className="card-hover">
              <CardContent className="p-6">
                <div className="flex items-center gap-4">
                  <div className="h-12 w-12 rounded-lg bg-primary/10 flex items-center justify-center neon-pulse">
                    <stat.icon className="h-6 w-6 text-primary" />
                  </div>
                  <div>
                    <p className="text-2xl font-bold text-primary metric-highlight">{stat.value}</p>
                    <p className="text-sm text-muted-foreground">{stat.label}</p>
                  </div>
                </div>
              </CardContent>
            </Card>
          </motion.div>
        ))}
      </div>

      {/* Chart and Actions */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          className="lg:col-span-2"
        >
          <Card className="h-full">
            <CardHeader className="flex flex-row items-center justify-between">
              <div>
                <CardTitle className="text-primary">Report Generation Trend</CardTitle>
                <p className="text-sm text-muted-foreground mt-1">Monthly report creation activity</p>
              </div>
            </CardHeader>
            <CardContent>
              <div className="h-[250px]">
                <ResponsiveContainer width="100%" height="100%">
                  <LineChart data={reportTrend}>
                    <CartesianGrid strokeDasharray="3 3" stroke="hsl(68, 50%, 20%)" vertical={false} />
                    <XAxis dataKey="month" stroke="hsl(68, 30%, 60%)" fontSize={12} tickLine={false} />
                    <YAxis stroke="hsl(68, 30%, 60%)" fontSize={12} tickLine={false} axisLine={false} />
                    <Tooltip content={<CustomTooltip />} />
                    <Line
                      type="monotone"
                      dataKey="reports"
                      stroke="hsl(68, 100%, 50%)"
                      strokeWidth={3}
                      dot={{ fill: 'hsl(68, 100%, 50%)', strokeWidth: 0, r: 4 }}
                      activeDot={{ r: 8, fill: 'hsl(57, 100%, 50%)' }}
                      animationDuration={2000}
                    />
                  </LineChart>
                </ResponsiveContainer>
              </div>
            </CardContent>
          </Card>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3 }}
        >
          <Card className="h-full">
            <CardHeader>
              <CardTitle className="text-primary">Quick Actions</CardTitle>
            </CardHeader>
            <CardContent className="space-y-3">
              <Button className="w-full justify-start gap-3 glow-primary" size="lg">
                <Plus className="h-5 w-5" />
                Create New Report
              </Button>
              <Button variant="outline" className="w-full justify-start gap-3" size="lg">
                <Download className="h-5 w-5" />
                Export All Reports
              </Button>
              <Button variant="outline" className="w-full justify-start gap-3" size="lg">
                <Calendar className="h-5 w-5" />
                Schedule Report
              </Button>
              <Button variant="outline" className="w-full justify-start gap-3" size="lg">
                <Share2 className="h-5 w-5" />
                Share Dashboard
              </Button>
            </CardContent>
          </Card>
        </motion.div>
      </div>

      {/* Reports List */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.4 }}
      >
        <Card>
          <CardHeader className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
            <div>
              <CardTitle className="text-primary flex items-center gap-2">
                <FileText className="h-5 w-5" />
                Recent Reports
              </CardTitle>
              <p className="text-sm text-muted-foreground mt-1">
                AI-generated insights and analysis
              </p>
            </div>
            <div className="flex gap-2 flex-wrap">
              {['all', 'Financial', 'Analytics', 'Prediction'].map((type) => (
                <Button
                  key={type}
                  variant={selectedType === type ? 'secondary' : 'outline'}
                  size="sm"
                  onClick={() => setSelectedType(type)}
                >
                  {type === 'all' ? 'All' : type}
                </Button>
              ))}
            </div>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {filteredReports.map((report, index) => {
                const statusConfig = getStatusConfig(report.status);
                return (
                  <motion.div
                    key={report.id}
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: index * 0.1 }}
                    className="p-4 rounded-lg border border-border hover:border-primary/50 transition-all bg-card/50 hover:bg-card card-hover"
                  >
                    <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                      <div className="flex-1">
                        <div className="flex items-center gap-3 mb-2">
                          <h3 className="font-semibold text-foreground">{report.title}</h3>
                          <Badge variant="outline" className="text-xs">
                            {report.type}
                          </Badge>
                          <Badge className={statusConfig.color}>
                            <statusConfig.icon className="h-3 w-3 mr-1" />
                            {report.status}
                          </Badge>
                        </div>
                        <div className="flex items-center gap-4 text-sm text-muted-foreground">
                          <span className="flex items-center gap-1">
                            <Calendar className="h-4 w-4" />
                            {report.date}
                          </span>
                          {report.aiScore && (
                            <span className="flex items-center gap-1 text-primary">
                              <TrendingUp className="h-4 w-4" />
                              AI Score: {report.aiScore}%
                            </span>
                          )}
                        </div>
                        {report.progress < 100 && (
                          <div className="mt-3">
                            <div className="flex items-center justify-between text-sm mb-1">
                              <span className="text-muted-foreground">Progress</span>
                              <span className="text-primary font-mono">{report.progress}%</span>
                            </div>
                            <Progress value={report.progress} className="h-2" />
                          </div>
                        )}
                      </div>
                      <div className="flex gap-2">
                        <Button variant="outline" size="sm">
                          <Eye className="h-4 w-4 mr-1" />
                          View
                        </Button>
                        <Button variant="outline" size="sm">
                          <Download className="h-4 w-4" />
                        </Button>
                      </div>
                    </div>
                  </motion.div>
                );
              })}
            </div>
          </CardContent>
        </Card>
      </motion.div>
    </div>
  );
}