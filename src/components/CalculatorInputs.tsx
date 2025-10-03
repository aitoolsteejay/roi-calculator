import { Label } from "@/components/ui/label";
import { Input } from "@/components/ui/input";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Slider } from "@/components/ui/slider";
import { Tooltip, TooltipContent, TooltipProvider, TooltipTrigger } from "@/components/ui/tooltip";
import { Info } from "lucide-react";

export interface CalculatorInputsProps {
  currency: string;
  setCurrency: (value: string) => void;
  connectionRequests: number;
  setConnectionRequests: (value: number) => void;
  acceptanceRate: number;
  setAcceptanceRate: (value: number) => void;
  replyRate: number;
  setReplyRate: (value: number) => void;
  positiveResponseRate: number;
  setPositiveResponseRate: (value: number) => void;
  meetingRateFromPositive: number;
  setMeetingRateFromPositive: (value: number) => void;
  closingRate: number;
  setClosingRate: (value: number) => void;
  averageTicketPrice: number;
  setAverageTicketPrice: (value: number) => void;
  averagePurchasesPerCustomer: number;
  setAveragePurchasesPerCustomer: (value: number) => void;
  duration: number;
  setDuration: (value: number) => void;
  monthlyCost: number;
  setMonthlyCost: (value: number) => void;
}

const currencies = [
  { code: "USD", symbol: "$", name: "United States Dollar" },
  { code: "INR", symbol: "₹", name: "Indian Rupee" },
  { code: "AUD", symbol: "A$", name: "Australian Dollar" },
  { code: "AED", symbol: "د.إ", name: "United Arab Dirham" },
  { code: "SGD", symbol: "S$", name: "Singapore Dollar" },
  { code: "HKD", symbol: "HK$", name: "Hong Kong Dollar" },
  { code: "CNY", symbol: "¥", name: "Chinese Yuan" },
  { code: "JPY", symbol: "¥", name: "Japanese Yen" },
  { code: "CAD", symbol: "C$", name: "Canadian Dollar" },
];

export const CalculatorInputs = ({
  currency,
  setCurrency,
  connectionRequests,
  setConnectionRequests,
  acceptanceRate,
  setAcceptanceRate,
  replyRate,
  setReplyRate,
  positiveResponseRate,
  setPositiveResponseRate,
  meetingRateFromPositive,
  setMeetingRateFromPositive,
  closingRate,
  setClosingRate,
  averageTicketPrice,
  setAverageTicketPrice,
  averagePurchasesPerCustomer,
  setAveragePurchasesPerCustomer,
  duration,
  setDuration,
  monthlyCost,
  setMonthlyCost,
}: CalculatorInputsProps) => {
  const formatNumber = (value: number) => {
    return value.toLocaleString('en-US');
  };

  const parseNumber = (value: string) => {
    return parseFloat(value.replace(/,/g, '')) || 0;
  };

  const negativeResponseRate = 100 - positiveResponseRate;

  return (
    <TooltipProvider>
      <div className="space-y-6">
        <div className="space-y-2">
          <Label className="text-sm font-semibold text-foreground">Currency</Label>
          <Select value={currency} onValueChange={setCurrency}>
            <SelectTrigger className="bg-input border-border text-foreground">
              <SelectValue />
            </SelectTrigger>
            <SelectContent className="bg-popover border-border">
              {currencies.map((curr) => (
                <SelectItem key={curr.code} value={curr.code} className="text-foreground">
                  {curr.code} – {curr.name}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>

        <div className="space-y-2">
          <Label className="text-sm font-semibold text-foreground">Connection Requests per Month</Label>
          <Input
            type="number"
            value={connectionRequests}
            onChange={(e) => setConnectionRequests(parseFloat(e.target.value) || 0)}
            className="bg-input border-border text-foreground"
            min="0"
          />
        </div>

        <div className="space-y-3">
          <div className="flex justify-between items-center gap-2">
            <div className="flex items-center gap-2">
              <Label className="text-sm font-semibold text-foreground">Acceptance Rate</Label>
              <Tooltip>
                <TooltipTrigger>
                  <Info className="w-4 h-4 text-muted-foreground" />
                </TooltipTrigger>
                <TooltipContent>
                  <p>Accepted Connections = Total Requests × (Acceptance Rate ÷ 100)</p>
                </TooltipContent>
              </Tooltip>
            </div>
            <span className="text-sm font-bold text-accent">{acceptanceRate}%</span>
          </div>
          <Slider
            value={[acceptanceRate]}
            onValueChange={(value) => setAcceptanceRate(value[0])}
            max={100}
            step={5}
            className="cursor-pointer"
          />
        </div>

        <div className="space-y-3">
          <div className="flex justify-between items-center gap-2">
            <div className="flex items-center gap-2">
              <Label className="text-sm font-semibold text-foreground">Reply Rate</Label>
              <Tooltip>
                <TooltipTrigger>
                  <Info className="w-4 h-4 text-muted-foreground" />
                </TooltipTrigger>
                <TooltipContent>
                  <p>Total Replies = Accepted Connections × (Reply Rate ÷ 100)</p>
                </TooltipContent>
              </Tooltip>
            </div>
            <span className="text-sm font-bold text-accent">{replyRate}%</span>
          </div>
          <Slider
            value={[replyRate]}
            onValueChange={(value) => setReplyRate(value[0])}
            max={100}
            step={5}
            className="cursor-pointer"
          />
        </div>

        <div className="space-y-3">
          <div className="flex justify-between items-center gap-2">
            <div className="flex items-center gap-2">
              <Label className="text-sm font-semibold text-foreground">Positive Response Rate</Label>
              <Tooltip>
                <TooltipTrigger>
                  <Info className="w-4 h-4 text-muted-foreground" />
                </TooltipTrigger>
                <TooltipContent>
                  <p>Positive Responses = Total Replies × (Positive Rate ÷ 100)</p>
                </TooltipContent>
              </Tooltip>
            </div>
            <span className="text-sm font-bold text-accent">{positiveResponseRate}%</span>
          </div>
          <Slider
            value={[positiveResponseRate]}
            onValueChange={(value) => setPositiveResponseRate(value[0])}
            max={100}
            step={5}
            className="cursor-pointer"
          />
        </div>

        <div className="space-y-2">
          <div className="flex justify-between items-center">
            <Label className="text-sm font-semibold text-muted-foreground">Negative Response Rate</Label>
            <span className="text-sm font-bold text-muted-foreground">{negativeResponseRate}%</span>
          </div>
          <div className="h-2 bg-secondary rounded-full">
            <div 
              className="h-full bg-muted-foreground/50 rounded-full transition-all"
              style={{ width: `${negativeResponseRate}%` }}
            />
          </div>
        </div>

        <div className="space-y-3">
          <div className="flex justify-between items-center gap-2">
            <div className="flex items-center gap-2">
              <Label className="text-sm font-semibold text-foreground">Meeting Rate from Positive Responses</Label>
              <Tooltip>
                <TooltipTrigger>
                  <Info className="w-4 h-4 text-muted-foreground" />
                </TooltipTrigger>
                <TooltipContent>
                  <p>Meetings = Positive Responses × (Meeting Rate ÷ 100)</p>
                </TooltipContent>
              </Tooltip>
            </div>
            <span className="text-sm font-bold text-accent">{meetingRateFromPositive}%</span>
          </div>
          <Slider
            value={[meetingRateFromPositive]}
            onValueChange={(value) => setMeetingRateFromPositive(value[0])}
            max={100}
            step={5}
            className="cursor-pointer"
          />
        </div>

        <div className="space-y-3">
          <div className="flex justify-between items-center gap-2">
            <div className="flex items-center gap-2">
              <Label className="text-sm font-semibold text-foreground">Sales Closing Rate</Label>
              <Tooltip>
                <TooltipTrigger>
                  <Info className="w-4 h-4 text-muted-foreground" />
                </TooltipTrigger>
                <TooltipContent>
                  <p>Deals Closed = Meetings × (Closing Rate ÷ 100)</p>
                </TooltipContent>
              </Tooltip>
            </div>
            <span className="text-sm font-bold text-accent">{closingRate}%</span>
          </div>
          <Slider
            value={[closingRate]}
            onValueChange={(value) => setClosingRate(value[0])}
            max={100}
            step={5}
            className="cursor-pointer"
          />
        </div>

        <div className="space-y-2">
          <Label className="text-sm font-semibold text-foreground">Average Ticket Price</Label>
          <Input
            type="text"
            value={formatNumber(averageTicketPrice)}
            onChange={(e) => setAverageTicketPrice(parseNumber(e.target.value))}
            className="bg-input border-border text-foreground"
          />
        </div>

        <div className="space-y-2">
          <Label className="text-sm font-semibold text-foreground">Average Purchases per Customer</Label>
          <Input
            type="number"
            value={averagePurchasesPerCustomer}
            onChange={(e) => setAveragePurchasesPerCustomer(parseFloat(e.target.value) || 0)}
            className="bg-input border-border text-foreground"
            min="0"
            step="0.1"
          />
        </div>

        <div className="space-y-2">
          <Label className="text-sm font-semibold text-foreground">Duration (Months)</Label>
          <Select value={duration.toString()} onValueChange={(value) => setDuration(parseInt(value))}>
            <SelectTrigger className="bg-input border-border text-foreground">
              <SelectValue />
            </SelectTrigger>
            <SelectContent className="bg-popover border-border">
              <SelectItem value="1" className="text-foreground">1 Month</SelectItem>
              <SelectItem value="3" className="text-foreground">3 Months</SelectItem>
              <SelectItem value="6" className="text-foreground">6 Months</SelectItem>
              <SelectItem value="12" className="text-foreground">12 Months</SelectItem>
            </SelectContent>
          </Select>
        </div>

        <div className="space-y-2">
          <Label className="text-sm font-semibold text-foreground">Monthly Service Cost</Label>
          <Input
            type="text"
            value={formatNumber(monthlyCost)}
            onChange={(e) => setMonthlyCost(parseNumber(e.target.value))}
            className="bg-input border-border text-foreground"
          />
        </div>
      </div>
    </TooltipProvider>
  );
};
