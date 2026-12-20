export interface Row {
  row: number; time: string; voter: string; nik: string; voterDept: string; voterFactory: string;
  candidate: string; candidateDept: string; candidateFactory: string; relationship: string; category: string;
  reason: string; status: string; note: string; decision: string;
  reviewNote: string; reviewedBy: string; reviewedAt: string;
}
export interface Candidate {
  key: string; name: string; dept: string; factory: string; cross: number; same: number;
  total: number; score: number; nominators: Row[];
}
export interface DashboardData {
  rows: Row[]; candidates: Candidate[]; counts: Record<string, number>; updatedAt: string;
}
export interface Session { token: string; user: string }
export type Decision = 'DISETUJUI' | 'DITOLAK' | 'RESET';