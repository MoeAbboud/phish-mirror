export type VerdictLabel = "SAFE" | "SUSPICIOUS" | "SCAM";
export type Channel = "email" | "sms" | "call";

export interface DetectionReason {
  code: string;
  title: string;
  evidence_snippet: string;
  weight: number;
}

export interface VerdictResult {
  verdict_label: VerdictLabel;
  verdict_score: number;
  reasons: DetectionReason[];
  tactics: string[];
  entities: {
    claimed_org?: string;
    requested_action?: string;
    payment_method?: string;
    callback_number?: string;
  };
  recommended_actions: string[];
  narrative_summary?: string;
}

export interface CallEvent {
  id: string;
  created_at: string;
  caller_number: string;
  agent_id: string;
  teli_call_id: string;
  transcript_text: string;
  redacted_transcript_text: string;
  verdict_label: VerdictLabel;
  verdict_score: number;
  reasons: DetectionReason[];
  tactics: string[];
  entities: VerdictResult["entities"];
  recommended_actions: string[];
  scenario_tag: string;
  narrative_summary?: string;
}

export interface MessageEvent {
  id: string;
  created_at: string;
  channel: "email" | "sms";
  raw_text: string;
  redacted_raw_text: string;
  verdict_label: VerdictLabel;
  verdict_score: number;
  reasons: DetectionReason[];
  tactics: string[];
  entities: VerdictResult["entities"];
  recommended_actions: string[];
  scenario_tag: string;
  narrative_summary?: string;
}