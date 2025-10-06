import { Card } from "@/components/ui/card";

interface FunnelChartProps {
  data: {
    label: string;
    value: number;
    percentage: number;
    previousValue: number;
  }[];
  currency: string;
}

export const FunnelChart = ({ data, currency }: FunnelChartProps) => {
  const locale = currency === 'INR' ? 'en-IN' : 'en-US';
  const maxValue = data[0]?.value || 1;

  return (
    <Card className="bg-card border-border p-6">
      <h3 className="text-xl font-bold text-foreground mb-6">Conversion Funnel</h3>
      <div className="space-y-3">
        {data.map((item, index) => {
          const widthPercentage = (item.value / maxValue) * 100;
          const isNegative = item.label === "Negative Responses";
          
          return (
            <div key={index} className="space-y-2">
              <div className="flex justify-between items-center">
                <span className="text-sm font-semibold text-foreground">{item.label}</span>
                <div className="flex items-center gap-2">
                  <span className="text-sm font-bold text-accent">{Math.round(item.value).toLocaleString(locale)}</span>
                  {index > 0 && (
                    <span className="text-xs text-muted-foreground">
                      ({Math.round(item.percentage)}% of prev)
                    </span>
                  )}
                </div>
              </div>
              <div className="relative flex items-center justify-center">
                <div 
                  className={`relative h-16 transition-all duration-500 ease-out rounded-xl shadow-lg hover:shadow-xl ${
                    isNegative ? 'bg-gradient-to-r from-muted to-muted-foreground/30' : 'bg-gradient-to-r from-accent to-accent/80'
                  }`}
                  style={{ 
                    width: `${Math.max(widthPercentage, 10)}%`,
                    borderRadius: '12px'
                  }}
                >
                  <div className="absolute inset-0 flex items-center justify-center">
                    <span className={`text-sm font-bold ${isNegative ? 'text-muted-foreground' : 'text-primary-foreground'}`}>
                      {Math.round(item.percentage)}%
                    </span>
                  </div>
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </Card>
  );
};
