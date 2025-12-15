import { motion } from 'framer-motion';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { AlertTriangle } from 'lucide-react';
import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  ReferenceDot,
} from 'recharts';

const data = [
  { name: 'Jan', value: 4000, anomaly: false },
  { name: 'Feb', value: 3000, anomaly: false },
  { name: 'Mar', value: 5000, anomaly: false },
  { name: 'Apr', value: 2780, anomaly: true },
  { name: 'May', value: 1890, anomaly: false },
  { name: 'Jun', value: 2390, anomaly: false },
  { name: 'Jul', value: 3490, anomaly: false },
  { name: 'Aug', value: 4200, anomaly: false },
  { name: 'Sep', value: 5100, anomaly: true },
  { name: 'Oct', value: 4800, anomaly: false },
  { name: 'Nov', value: 4300, anomaly: false },
  { name: 'Dec', value: 4900, anomaly: false },
];

const anomalies = data.filter(d => d.anomaly);

const CustomTooltip = ({ active, payload, label }: any) => {
  if (active && payload && payload.length) {
    const isAnomaly = payload[0].payload.anomaly;
    return (
      <div className="bg-card border border-border rounded-lg p-3 shadow-xl">
        <p className="text-sm font-medium text-foreground">{label}</p>
        <p className="text-lg font-bold text-primary">
          {payload[0].value.toLocaleString()}
        </p>
        {isAnomaly && (
          <div className="flex items-center gap-1 mt-1 text-warning">
            <AlertTriangle className="h-3 w-3" />
            <span className="text-xs">Anomaly Detected</span>
          </div>
        )}
      </div>
    );
  }
  return null;
};

export function AnomalyChart() {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, delay: 0.2 }}
    >
      <Card variant="gradient">
        <CardHeader className="flex flex-row items-center justify-between">
          <div>
            <CardTitle>Performance Metrics</CardTitle>
            <p className="text-sm text-muted-foreground mt-1">
              AI-detected anomalies highlighted
            </p>
          </div>
          <div className="flex items-center gap-4 text-sm">
            <div className="flex items-center gap-2">
              <div className="h-3 w-3 rounded-full bg-primary" />
              <span className="text-muted-foreground">Normal</span>
            </div>
            <div className="flex items-center gap-2">
              <div className="h-3 w-3 rounded-full bg-warning" />
              <span className="text-muted-foreground">Anomaly</span>
            </div>
          </div>
        </CardHeader>
        <CardContent>
          <div className="h-[300px] w-full">
            <ResponsiveContainer width="100%" height="100%">
              <LineChart data={data} margin={{ top: 20, right: 20, left: 0, bottom: 0 }}>
                <CartesianGrid 
                  strokeDasharray="3 3" 
                  stroke="hsl(var(--border))" 
                  vertical={false}
                />
                <XAxis 
                  dataKey="name" 
                  stroke="hsl(var(--muted-foreground))"
                  fontSize={12}
                  tickLine={false}
                  axisLine={false}
                />
                <YAxis 
                  stroke="hsl(var(--muted-foreground))"
                  fontSize={12}
                  tickLine={false}
                  axisLine={false}
                  tickFormatter={(value) => `${value / 1000}k`}
                />
                <Tooltip content={<CustomTooltip />} />
                <Line
                  type="monotone"
                  dataKey="value"
                  stroke="hsl(var(--primary))"
                  strokeWidth={3}
                  dot={false}
                  isAnimationActive={true}
                  animationDuration={2000}
                  animationEasing="ease-out"
                />
                {anomalies.map((anomaly, index) => (
                  <ReferenceDot
                    key={index}
                    x={anomaly.name}
                    y={anomaly.value}
                    r={8}
                    fill="hsl(var(--warning))"
                    stroke="hsl(var(--background))"
                    strokeWidth={2}
                    isFront={true}
                  />
                ))}
              </LineChart>
            </ResponsiveContainer>
          </div>
        </CardContent>
      </Card>
    </motion.div>
  );
}
