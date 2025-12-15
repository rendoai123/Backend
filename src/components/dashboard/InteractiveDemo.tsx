import { useState } from 'react';
import { motion } from 'framer-motion';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Sparkles, Table } from 'lucide-react';

const rawData = [
  { id: 1, metric: 'Page Views', value: 45231, trend: 'stable' },
  { id: 2, metric: 'Bounce Rate', value: 32.5, trend: 'down' },
  { id: 3, metric: 'Session Duration', value: 245, trend: 'up' },
  { id: 4, metric: 'Conversion Rate', value: 3.2, trend: 'up' },
  { id: 5, metric: 'Active Users', value: 1893, trend: 'up' },
];

const aiInsights = [
  { id: 1, metric: 'Page Views', insight: 'Traffic peak expected Tuesday 2PM', confidence: 94 },
  { id: 2, metric: 'Bounce Rate', insight: 'Below industry avg by 12%', confidence: 88 },
  { id: 3, metric: 'Session Duration', insight: 'Trending +15% vs last week', confidence: 91 },
  { id: 4, metric: 'Conversion Rate', insight: 'Optimize checkout for +0.8%', confidence: 85 },
  { id: 5, metric: 'Active Users', insight: 'Growth trajectory: +23% Q4', confidence: 89 },
];

export function InteractiveDemo() {
  const [showAI, setShowAI] = useState(false);

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, delay: 0.5 }}
    >
      <Card variant="glow">
        <CardHeader>
          <div className="flex items-center justify-between flex-wrap gap-4">
            <div>
              <CardTitle>Interactive Insights Demo</CardTitle>
              <p className="text-sm text-muted-foreground mt-1">
                Toggle between raw data and AI-enhanced insights
              </p>
            </div>
            <div className="flex items-center gap-2 p-1 rounded-lg bg-secondary">
              <Button
                variant={!showAI ? 'default' : 'ghost'}
                size="sm"
                onClick={() => setShowAI(false)}
                className="gap-2"
              >
                <Table className="h-4 w-4" />
                Raw Data
              </Button>
              <Button
                variant={showAI ? 'default' : 'ghost'}
                size="sm"
                onClick={() => setShowAI(true)}
                className="gap-2"
              >
                <Sparkles className="h-4 w-4" />
                AI Insight
              </Button>
            </div>
          </div>
        </CardHeader>
        <CardContent>
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead>
                <tr className="border-b border-border">
                  <th className="text-left py-3 px-4 text-sm font-medium text-muted-foreground">Metric</th>
                  <th className="text-left py-3 px-4 text-sm font-medium text-muted-foreground">
                    {showAI ? 'AI Insight' : 'Value'}
                  </th>
                  {showAI && (
                    <th className="text-right py-3 px-4 text-sm font-medium text-muted-foreground">Confidence</th>
                  )}
                </tr>
              </thead>
              <tbody>
                {(showAI ? aiInsights : rawData).map((item, index) => (
                  <motion.tr
                    key={item.id}
                    initial={{ opacity: 0, x: showAI ? 20 : -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: index * 0.05, duration: 0.2 }}
                    className="border-b border-border/50 hover:bg-secondary/30 transition-colors"
                  >
                    <td className="py-3 px-4">
                      <span className="font-medium text-foreground">{item.metric}</span>
                    </td>
                    <td className="py-3 px-4">
                      {showAI ? (
                        <div className="flex items-center gap-2">
                          <Sparkles className="h-4 w-4 text-primary" />
                          <span className="text-foreground">{(item as any).insight}</span>
                        </div>
                      ) : (
                        <span className="font-mono text-foreground">
                          {typeof (item as any).value === 'number' && (item as any).value > 1000
                            ? (item as any).value.toLocaleString()
                            : (item as any).value}
                          {(item as any).value < 100 && typeof (item as any).value === 'number' && '%'}
                          {(item as any).metric === 'Session Duration' && 's'}
                        </span>
                      )}
                    </td>
                    {showAI && (
                      <td className="py-3 px-4 text-right">
                        <div className="inline-flex items-center gap-2">
                          <div className="w-16 h-2 rounded-full bg-secondary overflow-hidden">
                            <motion.div
                              initial={{ width: 0 }}
                              animate={{ width: `${(item as any).confidence}%` }}
                              transition={{ duration: 0.5, delay: index * 0.1 }}
                              className="h-full bg-primary rounded-full"
                            />
                          </div>
                          <span className="text-sm text-muted-foreground font-mono">
                            {(item as any).confidence}%
                          </span>
                        </div>
                      </td>
                    )}
                  </motion.tr>
                ))}
              </tbody>
            </table>
          </div>
        </CardContent>
      </Card>
    </motion.div>
  );
}
