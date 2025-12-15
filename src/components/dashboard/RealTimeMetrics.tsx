import { motion } from 'framer-motion';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Server, Database, Cpu, Wifi } from 'lucide-react';

interface MetricItemProps {
  icon: React.ElementType;
  label: string;
  status: 'online' | 'processing' | 'syncing';
  value: string;
  index: number;
}

function MetricItem({ icon: Icon, label, status, value, index }: MetricItemProps) {
  const statusColors = {
    online: 'bg-success',
    processing: 'bg-warning',
    syncing: 'bg-info',
  };

  return (
    <motion.div
      initial={{ opacity: 0, x: -20 }}
      animate={{ opacity: 1, x: 0 }}
      transition={{ delay: 0.1 * index, duration: 0.3 }}
      className="flex items-center justify-between p-4 rounded-lg bg-secondary/30 hover:bg-secondary/50 transition-colors"
    >
      <div className="flex items-center gap-3">
        <div className="h-10 w-10 rounded-lg bg-primary/10 flex items-center justify-center">
          <Icon className="h-5 w-5 text-primary" />
        </div>
        <div>
          <p className="font-medium text-foreground">{label}</p>
          <p className="text-sm text-muted-foreground">{value}</p>
        </div>
      </div>
      
      <div className="flex items-center gap-2">
        <div className="live-indicator">
          <span className={`absolute inline-flex h-full w-full rounded-full ${statusColors[status]} opacity-75 animate-ping`} />
          <span className={`relative inline-flex rounded-full h-3 w-3 ${statusColors[status]}`} />
        </div>
        <span className="text-xs text-muted-foreground capitalize">{status}</span>
      </div>
    </motion.div>
  );
}

export function RealTimeMetrics() {
  const metrics = [
    { icon: Server, label: 'API Gateway', status: 'online' as const, value: '99.9% uptime' },
    { icon: Database, label: 'Data Pipeline', status: 'processing' as const, value: '2.3M records/sec' },
    { icon: Cpu, label: 'ML Engine', status: 'online' as const, value: '45 active models' },
    { icon: Wifi, label: 'Stream Sync', status: 'syncing' as const, value: 'Real-time' },
  ];

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, delay: 0.4 }}
    >
      <Card variant="gradient">
        <CardHeader>
          <div className="flex items-center justify-between">
            <div>
              <CardTitle>System Status</CardTitle>
              <p className="text-sm text-muted-foreground mt-1">
                Real-time infrastructure monitoring
              </p>
            </div>
            <div className="flex items-center gap-2 text-xs">
              <div className="live-indicator" />
              <span className="text-muted-foreground">Live</span>
            </div>
          </div>
        </CardHeader>
        <CardContent className="space-y-3">
          {metrics.map((metric, index) => (
            <MetricItem key={metric.label} {...metric} index={index} />
          ))}
        </CardContent>
      </Card>
    </motion.div>
  );
}
