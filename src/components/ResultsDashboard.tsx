import { Card } from "@/components/ui/card";
import { TrendingUp, Users, MessageSquare, Calendar, Handshake, DollarSign, Target } from "lucide-react";

interface ResultsDashboardProps {
  totalRequests: number;
  acceptedConnections: number;
  replies: number;
  meetings: number;
  deals: number;
  revenue: number;
  roi: number;
  currencySymbol: string;
}

export const ResultsDashboard = ({
  totalRequests,
  acceptedConnections,
  replies,
  meetings,
  deals,
  revenue,
  roi,
  currencySymbol,
}: ResultsDashboardProps) => {
  const formatNumber = (value: number) => {
    return Math.round(value).toLocaleString('en-US');
  };

  const formatCurrency = (value: number) => {
    return `${currencySymbol}${formatNumber(value)}`;
  };

  const MetricCard = ({ icon: Icon, label, value, highlight = false }: any) => (
    <Card className={`bg-card border-border p-6 transition-all duration-300 hover:shadow-[0_0_30px_hsl(45_100%_64%/0.15)] ${
      highlight ? 'bg-gradient-to-br from-card to-secondary' : ''
    }`}>
      <div className="flex items-start justify-between mb-3">
        <div className={`p-3 rounded-xl ${highlight ? 'bg-accent/20' : 'bg-secondary'}`}>
          <Icon className={`w-6 h-6 ${highlight ? 'text-accent' : 'text-foreground'}`} />
        </div>
      </div>
      <p className="text-sm text-muted-foreground mb-2 font-medium">{label}</p>
      <p className={`text-3xl font-bold ${highlight ? 'text-accent' : 'text-foreground'}`}>{value}</p>
    </Card>
  );

  return (
    <div className="space-y-6">
      {/* Top Highlight Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <Card className="bg-gradient-to-br from-card to-secondary border-border p-8 transition-all duration-300 hover:shadow-[0_0_40px_hsl(45_100%_64%/0.25)]">
          <div className="flex items-start justify-between mb-4">
            <div className="p-4 rounded-xl bg-accent/20">
              <DollarSign className="w-8 h-8 text-accent" />
            </div>
          </div>
          <p className="text-sm text-muted-foreground mb-3 font-medium uppercase tracking-wider">Total Revenue Generated</p>
          <p className="text-5xl font-bold text-accent mb-2">{formatCurrency(revenue)}</p>
        </Card>

        <Card className="bg-gradient-to-br from-card to-secondary border-border p-8 transition-all duration-300 hover:shadow-[0_0_40px_hsl(45_100%_64%/0.25)]">
          <div className="flex items-start justify-between mb-4">
            <div className="p-4 rounded-xl bg-accent/20">
              <Target className="w-8 h-8 text-accent" />
            </div>
          </div>
          <p className="text-sm text-muted-foreground mb-3 font-medium uppercase tracking-wider">Return on Investment</p>
          <p className="text-5xl font-bold text-accent mb-2">{roi.toFixed(1)}%</p>
        </Card>
      </div>

      {/* Funnel Metrics */}
      <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-4">
        <MetricCard 
          icon={TrendingUp}
          label="Total Requests Sent"
          value={formatNumber(totalRequests)}
        />
        <MetricCard 
          icon={Users}
          label="Accepted Connections"
          value={formatNumber(acceptedConnections)}
        />
        <MetricCard 
          icon={MessageSquare}
          label="Replies Received"
          value={formatNumber(replies)}
        />
        <MetricCard 
          icon={Calendar}
          label="Meetings Booked"
          value={formatNumber(meetings)}
        />
        <MetricCard 
          icon={Handshake}
          label="Deals Closed"
          value={formatNumber(deals)}
        />
      </div>
    </div>
  );
};
