export type ColumnKey = "channels" | "modules" | "systems" | "outcomes";

export type DiagramNode = { id: string; label: string; planned?: boolean };

export const channels: DiagramNode[] = [
  { id: "whatsapp", label: "WhatsApp" },
  { id: "web", label: "Web chat" },
  { id: "voice", label: "Voice", planned: true },
];

export const modules: DiagramNode[] = [
  { id: "nlu", label: "Natural-language understanding" },
  { id: "context", label: "Context management" },
  { id: "knowledge", label: "Knowledge retrieval" },
  { id: "workflow", label: "Workflow orchestration" },
  { id: "rules", label: "Business rules" },
];

export const systems: DiagramNode[] = [
  { id: "booking", label: "Booking systems" },
  { id: "payments", label: "Payment providers" },
  { id: "crm", label: "CRM platforms" },
  { id: "providers", label: "External service providers" },
  { id: "apis", label: "Business APIs" },
];

export const outcomes: DiagramNode[] = [
  { id: "bookings", label: "Completed bookings" },
  { id: "qualification", label: "Customer qualification" },
  { id: "discovery", label: "Service discovery" },
  { id: "payments", label: "Secure payments" },
  { id: "support", label: "Automated customer support" },
  { id: "workflows", label: "Executed business workflows" },
];

export const columns = [
  { key: "channels", title: "Customer channels", nodes: channels },
  { key: "modules", title: "Intelligence platform", nodes: modules },
  { key: "systems", title: "Business systems", nodes: systems },
  { key: "outcomes", title: "Business outcomes", nodes: outcomes },
] as const;

export const columnIndex: Record<ColumnKey, number> = {
  channels: 0,
  modules: 1,
  systems: 2,
  outcomes: 3,
};

export type Flow = {
  id: string;
  name: string;
  caption: string;
  active: Record<ColumnKey, string[]>;
};

export const flows: Flow[] = [
  {
    id: "book",
    name: "Book a service",
    caption:
      "A customer asks to book a service. The platform interprets the request, checks availability and confirms the booking.",
    active: {
      channels: ["whatsapp"],
      modules: ["nlu", "context", "knowledge", "workflow"],
      systems: ["booking", "crm"],
      outcomes: ["bookings", "discovery"],
    },
  },
  {
    id: "pay",
    name: "Take a payment",
    caption:
      "A customer is ready to pay. The platform applies business rules, hands the payment to a provider and confirms the result.",
    active: {
      channels: ["whatsapp", "web"],
      modules: ["context", "workflow", "rules"],
      systems: ["payments", "booking"],
      outcomes: ["payments", "bookings"],
    },
  },
  {
    id: "qualify",
    name: "Qualify an enquiry",
    caption:
      "A prospect describes what they need. The platform extracts the details, applies business rules and routes a qualified enquiry onward.",
    active: {
      channels: ["web"],
      modules: ["nlu", "context", "knowledge", "rules"],
      systems: ["crm", "apis", "providers"],
      outcomes: ["qualification", "support", "workflows"],
    },
  },
];

/** A node is lit once the animation has reached its column and the flow uses it. */
export function isLit(flow: Flow, stage: number, key: ColumnKey, id: string) {
  return stage > columnIndex[key] && flow.active[key].includes(id);
}
