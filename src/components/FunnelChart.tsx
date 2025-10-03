import { Card } from "@/components/ui/card";

interface FunnelChartProps {
  data: {
    label: string;
    value: number;
    percentage: number;
  }[];
}

export const FunnelChart = ({ data }: FunnelChartProps) => {
  const maxValue = data[0]?.value || 1;

  return (
    <Card className="bg-card border-border p-6">
      <h3 className="text-xl font-bold text-foreground mb-6">Conversion Funnel</h3>
      <div className="space-y-4">
        {data.map((item, index) => {
          const widthPercentage = (item.value / maxValue) * 100;
          
          return (
            <div key={index} className="space-y-2">
              <div className="flex justify-between items-center">
                <span className="text-sm font-semibold text-foreground">{item.label}</span>
                <span className="text-sm font-bold text-accent">{Math.round(item.value).toLocaleString()}</span>
              </div>
              <div className="relative h-12 bg-secondary rounded-lg overflow-hidden">
                <div 
                  className="absolute inset-y-0 left-0 bg-gradient-to-r from-accent to-accent/80 transition-all duration-500 ease-out flex items-center justify-end px-4"
                  style={{ width: `${Math.max(widthPercentage, 5)}%` }}
                >
                  {item.percentage > 0 && (
                    <span className="text-xs font-bold text-primary-foreground">
                      {item.percentage.toFixed(1)}%
                    </span>
                  )}
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </Card>
  );
};
