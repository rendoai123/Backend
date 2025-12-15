import { motion } from 'framer-motion';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { 
  AreaChart, 
  Area, 
  XAxis, 
  YAxis, 
  CartesianGrid, 
  Tooltip, 
  ResponsiveContainer,
  BarChart,
  Bar,
  PieChart,
  Pie,
  Cell,
  RadarChart,
  PolarGrid,
  PolarAngleAxis,
  PolarRadiusAxis,
  Radar
} from 'recharts';
import { TrendingUp, Eye, Clock, Target, Zap, BarChart3 } from 'lucide-react';

const trafficData = [
  { name: 'Mon', visitors: 4000, pageViews: 2400, sessions: 1800 },
  { name: 'Tue', visitors: 3000, pageViews: 1398, sessions: 1200 },
  { name: 'Wed', visitors: 5000, pageViews: 9800, sessions: 4200 },
  { name: 'Thu', visitors: 2780, pageViews: 3908, sessions: 2100 },
  { name: 'Fri', visitors: 1890, pageViews: 4800, sessions: 2800 },
  { name: 'Sat', visitors: 2390, pageViews: 3800, sessions: 2200 },
  { name: 'Sun', visitors: 3490, pageViews: 4300, sessions: 2900 },
];

const conversionData = [
  { name: 'Landing', value: 4000 },
  { name: 'Signup', value: 3200 },
  { name: 'Activated', value: 2400 },
  { name: 'Subscribed', value: 1800 },
];

const deviceData = [
  { name: 'Desktop', value: 45, color: 'hsl(68, 100%, 50%)' },
  { name: 'Mobile', value: 35, color: 'hsl(57, 100%, 50%)' },
  { name: 'Tablet', value: 20, color: 'hsl(68, 80%, 40%)' },
];

const performanceData = [
  { metric: 'Speed', A: 120, fullMark: 150 },
  { metric: 'Accuracy', A: 98, fullMark: 150 },
  { metric: 'Efficiency', A: 86, fullMark: 150 },
  { metric: 'Reliability', A: 99, fullMark: 150 },
  { metric: 'Scalability', A: 85, fullMark: 150 },
  { metric: 'Security', A: 95, fullMark: 150 },
];

const analyticsMetrics = [
  { label: 'Total Views', value: '2.4M', change: '+12.5%', icon: Eye },
  { label: 'Avg. Session', value: '4m 32s', change: '+8.2%', icon: Clock },
  { label: 'Conversion', value: '3.24%', change: '+23.1%', icon: Target },
  { label: 'AI Accuracy', value: '99.2%', change: '+0.8%', icon: Zap },
];

const CustomTooltip = ({ active, payload, label }: any) => {
  if (active && payload && payload.length) {
    return (
      <div className="bg-card border border-border rounded-lg p-3 shadow-xl glow-subtle">
        <p className="text-sm font-medium text-primary">{label}</p>
        {payload.map((entry: any, index: number) => (
          <p key={index} className="text-sm text-muted-foreground">
            {entry.name}: <span className="text-primary font-mono">{entry.value.toLocaleString()}</span>
          </p>
        ))}
      </div>
    );
  }
  return null;
};

export default function AnalyticsPage() {
  return (
    <div className="space-y-6">
      {/* Metrics Row */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {analyticsMetrics.map((metric, index) => (
          <motion.div
            key={metric.label}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: index * 0.1 }}
          >
            <Card className="card-hover scan-line">
              <CardContent className="p-6">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm text-muted-foreground">{metric.label}</p>
                    <p className="text-3xl font-bold text-primary metric-highlight">{metric.value}</p>
                    <p className="text-sm text-accent">{metric.change}</p>
                  </div>
                  <div className="h-12 w-12 rounded-lg bg-primary/10 flex items-center justify-center neon-pulse">
                    <metric.icon className="h-6 w-6 text-primary" />
                  </div>
                </div>
              </CardContent>
            </Card>
          </motion.div>
        ))}
      </div>

      {/* Traffic Chart */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.2 }}
      >
        <Card className="data-stream">
          <CardHeader className="flex flex-row items-center justify-between">
            <div>
              <CardTitle className="text-primary">Traffic Analytics</CardTitle>
              <p className="text-sm text-muted-foreground mt-1">
                Real-time visitor tracking with AI predictions
              </p>
            </div>
            <div className="flex gap-2">
              <Button variant="outline" size="sm">Daily</Button>
              <Button variant="secondary" size="sm">Weekly</Button>
              <Button variant="outline" size="sm">Monthly</Button>
            </div>
          </CardHeader>
          <CardContent>
            <div className="h-[350px]">
              <ResponsiveContainer width="100%" height="100%">
                <AreaChart data={trafficData}>
                  <defs>
                    <linearGradient id="colorVisitors" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="5%" stopColor="hsl(68, 100%, 50%)" stopOpacity={0.3}/>
                      <stop offset="95%" stopColor="hsl(68, 100%, 50%)" stopOpacity={0}/>
                    </linearGradient>
                    <linearGradient id="colorPageViews" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="5%" stopColor="hsl(57, 100%, 50%)" stopOpacity={0.3}/>
                      <stop offset="95%" stopColor="hsl(57, 100%, 50%)" stopOpacity={0}/>
                    </linearGradient>
                  </defs>
                  <CartesianGrid strokeDasharray="3 3" stroke="hsl(68, 50%, 20%)" vertical={false} />
                  <XAxis dataKey="name" stroke="hsl(68, 30%, 60%)" fontSize={12} tickLine={false} />
                  <YAxis stroke="hsl(68, 30%, 60%)" fontSize={12} tickLine={false} axisLine={false} />
                  <Tooltip content={<CustomTooltip />} />
                  <Area
                    type="monotone"
                    dataKey="visitors"
                    stroke="hsl(68, 100%, 50%)"
                    strokeWidth={2}
                    fillOpacity={1}
                    fill="url(#colorVisitors)"
                    animationDuration={2000}
                  />
                  <Area
                    type="monotone"
                    dataKey="pageViews"
                    stroke="hsl(57, 100%, 50%)"
                    strokeWidth={2}
                    fillOpacity={1}
                    fill="url(#colorPageViews)"
                    animationDuration={2000}
                  />
                </AreaChart>
              </ResponsiveContainer>
            </div>
          </CardContent>
        </Card>
      </motion.div>

      {/* Bottom Row */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Conversion Funnel */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3 }}
        >
          <Card className="h-full">
            <CardHeader>
              <CardTitle className="flex items-center gap-2 text-primary">
                <BarChart3 className="h-5 w-5" />
                Conversion Funnel
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="h-[250px]">
                <ResponsiveContainer width="100%" height="100%">
                  <BarChart data={conversionData} layout="vertical">
                    <CartesianGrid strokeDasharray="3 3" stroke="hsl(68, 50%, 20%)" horizontal={false} />
                    <XAxis type="number" stroke="hsl(68, 30%, 60%)" fontSize={12} />
                    <YAxis dataKey="name" type="category" stroke="hsl(68, 30%, 60%)" fontSize={12} width={80} />
                    <Tooltip content={<CustomTooltip />} />
                    <Bar dataKey="value" fill="hsl(68, 100%, 50%)" radius={[0, 4, 4, 0]} animationDuration={1500} />
                  </BarChart>
                </ResponsiveContainer>
              </div>
            </CardContent>
          </Card>
        </motion.div>

        {/* Device Distribution */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4 }}
        >
          <Card className="h-full">
            <CardHeader>
              <CardTitle className="text-primary">Device Distribution</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="h-[250px]">
                <ResponsiveContainer width="100%" height="100%">
                  <PieChart>
                    <Pie
                      data={deviceData}
                      cx="50%"
                      cy="50%"
                      innerRadius={60}
                      outerRadius={90}
                      paddingAngle={5}
                      dataKey="value"
                      animationDuration={1500}
                    >
                      {deviceData.map((entry, index) => (
                        <Cell key={`cell-${index}`} fill={entry.color} />
                      ))}
                    </Pie>
                    <Tooltip content={<CustomTooltip />} />
                  </PieChart>
                </ResponsiveContainer>
              </div>
              <div className="flex justify-center gap-4 mt-4">
                {deviceData.map((item) => (
                  <div key={item.name} className="flex items-center gap-2">
                    <div className="h-3 w-3 rounded-full" style={{ backgroundColor: item.color }} />
                    <span className="text-sm text-muted-foreground">{item.name}</span>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </motion.div>

        {/* AI Performance */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.5 }}
        >
          <Card className="h-full">
            <CardHeader>
              <CardTitle className="flex items-center gap-2 text-primary">
                <Zap className="h-5 w-5" />
                AI Performance
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="h-[250px]">
                <ResponsiveContainer width="100%" height="100%">
                  <RadarChart data={performanceData}>
                    <PolarGrid stroke="hsl(68, 50%, 20%)" />
                    <PolarAngleAxis dataKey="metric" stroke="hsl(68, 30%, 60%)" fontSize={11} />
                    <PolarRadiusAxis stroke="hsl(68, 30%, 60%)" fontSize={10} />
                    <Radar
                      name="Performance"
                      dataKey="A"
                      stroke="hsl(68, 100%, 50%)"
                      fill="hsl(68, 100%, 50%)"
                      fillOpacity={0.3}
                      animationDuration={1500}
                    />
                  </RadarChart>
                </ResponsiveContainer>
              </div>
            </CardContent>
          </Card>
        </motion.div>
      </div>
    </div>
  );
}