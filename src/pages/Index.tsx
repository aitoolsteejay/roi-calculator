import { useState } from "react";
import { CalculatorInputs } from "@/components/CalculatorInputs";
import { ResultsDashboard } from "@/components/ResultsDashboard";
import { FunnelChart } from "@/components/FunnelChart";
import { RevenueChart } from "@/components/RevenueChart";
import { Button } from "@/components/ui/button";
import { Download } from "lucide-react";
import { toast } from "sonner";
import logo from "@/assets/logo.png";

const currencies = {
  USD: "$",
  INR: "₹",
  AUD: "A$",
  AED: "د.إ",
  SGD: "S$",
  HKD: "HK$",
  CNY: "¥",
  JPY: "¥",
  CAD: "C$",
};

const Index = () => {
  const [currency, setCurrency] = useState("USD");
  const [connectionRequests, setConnectionRequests] = useState(0);
  const [acceptanceRate, setAcceptanceRate] = useState(0);
  const [replyRate, setReplyRate] = useState(0);
  const [meetingsPer100, setMeetingsPer100] = useState(0);
  const [closingRate, setClosingRate] = useState(0);
  const [customerLTV, setCustomerLTV] = useState(0);
  const [duration, setDuration] = useState(12);
  const [monthlyCost, setMonthlyCost] = useState(0);

  // Calculations
  const totalRequests = connectionRequests * duration;
  const acceptedConnections = totalRequests * (acceptanceRate / 100);
  const replies = acceptedConnections * (replyRate / 100);
  const meetings = replies * (meetingsPer100 / 100);
  const deals = meetings * (closingRate / 100);
  const revenue = deals * customerLTV;
  const totalServiceCost = monthlyCost * duration;
  const roi = totalServiceCost > 0 ? ((revenue - totalServiceCost) / totalServiceCost) * 100 : 0;

  const currencySymbol = currencies[currency as keyof typeof currencies];

  const funnelData = [
    { label: "Connection Requests", value: totalRequests, percentage: 100 },
    { label: "Accepted Connections", value: acceptedConnections, percentage: acceptanceRate },
    { label: "Replies Received", value: replies, percentage: (replies / totalRequests) * 100 },
    { label: "Meetings Booked", value: meetings, percentage: (meetings / totalRequests) * 100 },
    { label: "Deals Closed", value: deals, percentage: (deals / totalRequests) * 100 },
  ];

  const handleExport = () => {
    toast.success("Export functionality will be implemented soon!");
  };

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <header className="border-b border-border bg-background/80 backdrop-blur-sm sticky top-0 z-50">
        <div className="container mx-auto px-4 py-4 flex items-center justify-between">
          <img src={logo} alt="More Logo" className="h-10" />
          <Button 
            onClick={handleExport}
            className="bg-accent hover:bg-accent/90 text-primary-foreground font-semibold"
          >
            <Download className="w-4 h-4 mr-2" />
            Export Results
          </Button>
        </div>
      </header>

      {/* Main Content */}
      <main className="container mx-auto px-4 py-8">
        <div className="mb-8 text-center">
          <h1 className="text-4xl md:text-5xl font-bold text-foreground mb-3">
            ROI Calculator
          </h1>
          <p className="text-lg text-muted-foreground">
            Calculate your outreach ROI in real-time
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
          {/* Left Panel - Inputs */}
          <div className="lg:col-span-4">
            <div className="bg-card border border-border rounded-2xl p-6 sticky top-24">
              <h2 className="text-2xl font-bold text-foreground mb-6">Your Inputs</h2>
              <CalculatorInputs
                currency={currency}
                setCurrency={setCurrency}
                connectionRequests={connectionRequests}
                setConnectionRequests={setConnectionRequests}
                acceptanceRate={acceptanceRate}
                setAcceptanceRate={setAcceptanceRate}
                replyRate={replyRate}
                setReplyRate={setReplyRate}
                meetingsPer100={meetingsPer100}
                setMeetingsPer100={setMeetingsPer100}
                closingRate={closingRate}
                setClosingRate={setClosingRate}
                customerLTV={customerLTV}
                setCustomerLTV={setCustomerLTV}
                duration={duration}
                setDuration={setDuration}
                monthlyCost={monthlyCost}
                setMonthlyCost={setMonthlyCost}
              />
            </div>
          </div>

          {/* Right Panel - Results */}
          <div className="lg:col-span-8 space-y-6">
            <ResultsDashboard
              totalRequests={totalRequests}
              acceptedConnections={acceptedConnections}
              replies={replies}
              meetings={meetings}
              deals={deals}
              revenue={revenue}
              roi={roi}
              currencySymbol={currencySymbol}
            />

            <div className="grid grid-cols-1 xl:grid-cols-2 gap-6">
              <FunnelChart data={funnelData} />
              <RevenueChart 
                duration={duration}
                revenue={revenue}
                currencySymbol={currencySymbol}
                serviceCost={totalServiceCost}
              />
            </div>
          </div>
        </div>
      </main>

      {/* Footer */}
      <footer className="border-t border-border mt-16 py-8">
        <div className="container mx-auto px-4 text-center text-sm text-muted-foreground">
          <p>© 2025 More. All rights reserved.</p>
        </div>
      </footer>
    </div>
  );
};

export default Index;
