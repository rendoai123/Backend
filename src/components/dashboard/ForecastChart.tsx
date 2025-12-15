import { motion } from 'framer-motion';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  ReferenceArea,
} from 'recharts';

const historicalData = [
  { name: 'Jan', actual: 4000 },
  { name: 'Feb', actual: 3200 },
  { name: 'Mar', actual: 5100 },
  { name: 'Apr', actual: 4800 },
  { name: 'May', actual: 5200 },
  { name: 'Jun', actual: 5800 },
];

const forecastData = [
  { name: 'Jun', actual: 5800, forecast: 5800 },
  { name: 'Jul', forecast: 6200 },
  { name: 'Aug', forecast: 6800 },
  { name: 'Sep', forecast: 7100 },
  { name: 'Oct', forecast: 7500 },
  { name: 'Nov', forecast: 7900 },
  { name: 'Dec', forecast: 8400 },
];

const combinedData = [
  ...historicalData.map(d => ({ ...d, forecast: null })),
  ...forecastData.slice(1),
];

const CustomTooltip = ({ active, payload, label }: any) => {
  if (active && payload && payload.length) {
    const hasActual = payload.find((p: any) => p.dataKey === 'actual');
    const hasForecast = payload.find((p: any) => p.dataKey === 'forecast');
    
    return (
      <div className="bg-card border border-border rounded-lg p-3 shadow-xl">
        <p className="text-sm font-medium text-foreground mb-2">{label}</p>
        {hasActual && hasActual.value && (
          <p className="text-sm">
            <span className="text-muted-foreground">Actual: </span>
            <span className="font-bold text-primary">{hasActual.value.toLocaleString()}</span>
          </p>
        )}
        {hasForecast && hasForecast.value && (
          <p className="text-sm">
            <span className="text-muted-foreground">Forecast: </span>
            <span className="font-bold text-accent">{hasForecast.value.toLocaleString()}</span>
          </p>
        )}
      </div>
    );
  }
  return null;
};

export function ForecastChart() {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, delay: 0.3 }}
    >
      <Card variant="gradient">
        <CardHeader className="flex flex-row items-center justify-between">
          <div>
            <CardTitle>Revenue Forecast</CardTitle>
            <p className="text-sm text-muted-foreground mt-1">
              AI-powered predictive analytics
            </p>
          </div>
          <div className="flex items-center gap-4 text-sm">
            <div className="flex items-center gap-2">
              <div className="h-3 w-3 rounded-full bg-primary" />
              <span className="text-muted-foreground">Actual</span>
            </div>
            <div className="flex items-center gap-2">
              <div className="h-1 w-6 border-t-2 border-dashed border-accent" />
              <span className="text-muted-foreground">Forecast</span>
            </div>
          </div>
        </CardHeader>
        <CardContent>
          <div className="h-[300px] w-full">
            <ResponsiveContainer width="100%" height="100%">
              <LineChart data={combinedData} margin={{ top: 20, right: 20, left: 0, bottom: 0 }}>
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
                  tickFormatter={(value) => `$${value / 1000}k`}
                />
                <Tooltip content={<CustomTooltip />} />
                
                {/* Forecast zone background */}
                <ReferenceArea 
                  x1="Jun" 
                  x2="Dec" 
                  fill="hsl(var(--accent))" 
                  fillOpacity={0.05}
                />
                
                {/* Actual data line */}
                <Line
                  type="monotone"
                  dataKey="actual"
                  stroke="hsl(var(--primary))"
                  strokeWidth={3}
                  dot={{ fill: 'hsl(var(--primary))', strokeWidth: 0, r: 4 }}
                  isAnimationActive={true}
                  animationDuration={1500}
                  animationEasing="ease-out"
                  connectNulls={false}
                />
                
                {/* Forecast line */}
                <Line
                  type="monotone"
                  dataKey="forecast"
                  stroke="hsl(var(--accent))"
                  strokeWidth={3}
                  strokeDasharray="8 4"
                  dot={{ fill: 'hsl(var(--accent))', strokeWidth: 0, r: 4 }}
                  isAnimationActive={true}
                  animationDuration={2000}
                  animationEasing="ease-out"
                  animationBegin={1000}
                />
              </LineChart>
            </ResponsiveContainer>
          </div>
        </CardContent>
      </Card>
    </motion.div>
  );
}
