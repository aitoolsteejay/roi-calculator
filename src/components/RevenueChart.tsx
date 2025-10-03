import { Card } from "@/components/ui/card";
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from "recharts";

interface RevenueChartProps {
  duration: number;
  revenue: number;
  currencySymbol: string;
}

export const RevenueChart = ({ duration, revenue, currencySymbol }: RevenueChartProps) => {
  const generateData = () => {
    const data = [];
    const revenuePerMonth = revenue / duration;
    
    for (let i = 1; i <= duration; i++) {
      data.push({
        month: `Month ${i}`,
        revenue: revenuePerMonth * i,
      });
    }
    
    return data;
  };

  const data = generateData();

  const CustomTooltip = ({ active, payload }: any) => {
    if (active && payload && payload.length) {
      return (
        <div className="bg-card border border-border p-3 rounded-lg shadow-lg">
          <p className="text-sm text-muted-foreground">{payload[0].payload.month}</p>
          <p className="text-lg font-bold text-accent">
            {currencySymbol}{Math.round(payload[0].value).toLocaleString()}
          </p>
        </div>
      );
    }
    return null;
  };

  return (
    <Card className="bg-card border-border p-6">
      <h3 className="text-xl font-bold text-foreground mb-6">Revenue Growth</h3>
      <ResponsiveContainer width="100%" height={300}>
        <LineChart data={data}>
          <CartesianGrid strokeDasharray="3 3" stroke="hsl(0 0% 20%)" />
          <XAxis 
            dataKey="month" 
            stroke="hsl(0 0% 65%)"
            style={{ fontSize: '12px' }}
          />
          <YAxis 
            stroke="hsl(0 0% 65%)"
            style={{ fontSize: '12px' }}
            tickFormatter={(value) => `${currencySymbol}${(value / 1000).toFixed(0)}k`}
          />
          <Tooltip content={<CustomTooltip />} />
          <Line 
            type="monotone" 
            dataKey="revenue" 
            stroke="hsl(45 100% 64%)" 
            strokeWidth={3}
            dot={{ fill: 'hsl(45 100% 64%)', strokeWidth: 2, r: 5 }}
            activeDot={{ r: 7, fill: 'hsl(45 100% 64%)' }}
          />
        </LineChart>
      </ResponsiveContainer>
    </Card>
  );
};
