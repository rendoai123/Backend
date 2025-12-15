import { motion } from 'framer-motion';
import { LucideIcon, TrendingUp, TrendingDown } from 'lucide-react';
import { Card, CardContent } from '@/components/ui/card';
import { AnimatedCounter } from './AnimatedCounter';

interface KPICardProps {
  title: string;
  value: number;
  prefix?: string;
  suffix?: string;
  decimals?: number;
  change?: number;
  icon: LucideIcon;
  index: number;
}

export function KPICard({ 
  title, 
  value, 
  prefix = '', 
  suffix = '', 
  decimals = 0,
  change,
  icon: Icon,
  index 
}: KPICardProps) {
  const isPositive = change && change > 0;
  const isNegative = change && change < 0;

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, delay: index * 0.1 }}
    >
      <Card variant="glow" className="card-hover overflow-hidden relative">
        <div className="absolute inset-0 bg-gradient-to-br from-primary/5 to-transparent" />
        <CardContent className="p-6 relative">
          <div className="flex items-center justify-between mb-4">
            <span className="text-sm text-muted-foreground font-medium">{title}</span>
            <div className="h-10 w-10 rounded-lg bg-primary/10 flex items-center justify-center">
              <Icon className="h-5 w-5 text-primary" />
            </div>
          </div>
          
          <div className="space-y-2">
            <div className="text-3xl font-bold text-foreground">
              <AnimatedCounter 
                end={value} 
                prefix={prefix} 
                suffix={suffix}
                decimals={decimals}
              />
            </div>
            
            {change !== undefined && (
              <div className="flex items-center gap-1">
                {isPositive ? (
                  <TrendingUp className="h-4 w-4 text-success" />
                ) : isNegative ? (
                  <TrendingDown className="h-4 w-4 text-destructive" />
                ) : null}
                <span className={`text-sm font-medium ${
                  isPositive ? 'text-success' : isNegative ? 'text-destructive' : 'text-muted-foreground'
                }`}>
                  {isPositive ? '+' : ''}{change}%
                </span>
                <span className="text-xs text-muted-foreground">vs last month</span>
              </div>
            )}
          </div>
        </CardContent>
      </Card>
    </motion.div>
  );
}
