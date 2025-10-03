import { Card } from "@/components/ui/card";
import { TrendingUp, Users, MessageSquare, Calendar, Handshake, ThumbsUp, ThumbsDown, DollarSign } from "lucide-react";

interface ResultsDashboardProps {
  totalRequests: number;
  acceptedConnections: number;
  replies: number;
  positiveReplies: number;
  negativeReplies: number;
  meetings: number;
  deals: number;
  revenue: number;
  roi: number;
  currencySymbol: string;
  customerLTV: number;
  acceptanceRate: number;
  replyRate: number;
  positiveResponseRate: number;
  meetingRateFromPositive: number;
  closingRate: number;
}

export const ResultsDashboard = ({
  totalRequests,
  acceptedConnections,
  replies,
  positiveReplies,
  negativeReplies,
  meetings,
  deals,
  revenue,
  roi,
  currencySymbol,
  customerLTV,
  acceptanceRate,
  replyRate,
  positiveResponseRate,
  meetingRateFromPositive,
  closingRate,
}: ResultsDashboardProps) => {
  const formatNumber = (value: number) => {
    return Math.round(value).toLocaleString('en-US');
  };

  const formatCurrency = (value: number) => {
    return `${currencySymbol}${formatNumber(value)}`;
  };

  const MetricCard = ({ icon: Icon, label, value, percentage, highlight = false }: any) => (
    <Card className={`bg-card border-border p-6 transition-all duration-300 hover:shadow-[0_0_30px_hsl(45_100%_64%/0.15)] ${
      highlight ? 'bg-gradient-to-br from-card to-secondary' : ''
    }`}>
      <div className="flex items-start justify-between mb-3">
        <div className={`p-3 rounded-xl ${highlight ? 'bg-accent/20' : 'bg-secondary'}`}>
          <Icon className={`w-6 h-6 ${highlight ? 'text-accent' : 'text-foreground'}`} />
        </div>
      </div>
      <p className="text-sm text-muted-foreground mb-2 font-medium">{label}</p>
      <div className="flex items-baseline gap-2">
        <p className={`text-3xl font-bold ${highlight ? 'text-accent' : 'text-foreground'}`}>{value}</p>
        {percentage !== undefined && (
          <span className="text-sm font-semibold text-accent">({percentage.toFixed(1)}%)</span>
        )}
      </div>
    </Card>
  );

  return (
    <div className="space-y-6">
      {/* Top Highlight Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <Card className="bg-gradient-to-br from-card to-secondary border-border p-8 transition-all duration-300 hover:shadow-[0_0_40px_hsl(45_100%_64%/0.25)]">
          <p className="text-sm text-muted-foreground mb-3 font-medium uppercase tracking-wider">Total Revenue Generated</p>
          <p className="text-5xl font-bold text-accent mb-2">{formatCurrency(revenue)}</p>
        </Card>

        <Card className="bg-gradient-to-br from-card to-secondary border-border p-8 transition-all duration-300 hover:shadow-[0_0_40px_hsl(45_100%_64%/0.25)]">
          <p className="text-sm text-muted-foreground mb-3 font-medium uppercase tracking-wider">Return on Investment</p>
          <p className="text-5xl font-bold text-accent mb-2">{roi.toFixed(1)}%</p>
        </Card>

        <Card className="bg-gradient-to-br from-card to-secondary border-border p-8 transition-all duration-300 hover:shadow-[0_0_40px_hsl(45_100%_64%/0.25)]">
          <p className="text-sm text-muted-foreground mb-3 font-medium uppercase tracking-wider">Customer LTV</p>
          <p className="text-5xl font-bold text-accent mb-2">{formatCurrency(customerLTV)}</p>
        </Card>
      </div>

      {/* Funnel Metrics */}
      <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-7 gap-4">
        <MetricCard 
          icon={TrendingUp}
          label="Total Requests"
          value={formatNumber(totalRequests)}
        />
        <MetricCard 
          icon={Users}
          label="Accepted"
          value={formatNumber(acceptedConnections)}
          percentage={acceptanceRate}
        />
        <MetricCard 
          icon={MessageSquare}
          label="Total Replies"
          value={formatNumber(replies)}
          percentage={acceptedConnections > 0 ? (replies / acceptedConnections) * 100 : 0}
        />
        <MetricCard 
          icon={ThumbsUp}
          label="Positive"
          value={formatNumber(positiveReplies)}
          percentage={positiveResponseRate}
        />
        <MetricCard 
          icon={ThumbsDown}
          label="Negative"
          value={formatNumber(negativeReplies)}
          percentage={100 - positiveResponseRate}
        />
        <MetricCard 
          icon={Calendar}
          label="Meetings"
          value={formatNumber(meetings)}
          percentage={positiveReplies > 0 ? (meetings / positiveReplies) * 100 : 0}
        />
        <MetricCard 
          icon={Handshake}
          label="Deals"
          value={formatNumber(deals)}
          percentage={meetings > 0 ? (deals / meetings) * 100 : 0}
        />
      </div>
    </div>
  );
};
