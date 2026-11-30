export type Incident = {
  id: string;
  label: string;
  severity: "blocker" | "high" | "medium";
  title: string;
  elapsed: string;
  unit: string;
  driver: string;
  corridor: string;
  impact: string;
  trip: string;
  note: string;
};

export const incidents: Incident[] = [
  { id: "INC-9941", label: "CRITICAL BLOCKER", severity: "blocker", title: "Transmission Failure: Powertrain Fault", elapsed: "18m", unit: "VAN-112 · Mateo Rossi", corridor: "I-880 N Milepost 18.4", impact: "High-Value Parcels", trip: "TR-8849 (Priority)", driver: "Mateo Rossi", note: "AI Recommendation Generated: 94% confidence transfer protocol" },
  { id: "INC-9938", label: "CRITICAL BLOCKER", severity: "blocker", title: "Minor Collision / Police Report In Progress", elapsed: "34m", unit: "RIG-404 · Sarah Chen", corridor: "Terminal 4 Ramp West", impact: "1 Freight Container", trip: "TR-8812", driver: "Sarah Chen", note: "Safety checks completed. Insurance dossier generated." },
  { id: "INC-9932", label: "HIGH PRIORITY", severity: "high", title: "Severe Bottleneck >45m: Bay Bridge Gridlock", elapsed: "42m", unit: "VAN-088 · Kevin Patel", corridor: "I-80 West Toll Plaza", impact: "22 Packages", trip: "TR-8799", driver: "Kevin Patel", note: "8 accounts at risk" },
  { id: "INC-9925", label: "MEDIUM ISSUE", severity: "medium", title: "Signature Required: Recipient Absent at Bay Logistics Hub", elapsed: "55m", unit: "TRK-205 · Lena Moore", corridor: "Bay Logistics Hub", impact: "1 delivery", trip: "TR-8742", driver: "Lena Moore", note: "Attempt 2 of 3" },
];

export const incidentTabs = [
  { label: "All Active", count: "8" },
  { label: "Breakdown & Telematics", count: "2" },
  { label: "Delivery Failures", count: "3" },
  { label: "Route Delays", count: "3" },
  { label: "Resolved Log", count: "" },
];
