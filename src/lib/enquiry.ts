export const ENQUIRY_TYPES = ["teacher", "tuition", "kindergarten", "institution", "bulk", "adoption", "pilot", "feedback", "content", "strategic", "general"] as const;
export type EnquiryType = (typeof ENQUIRY_TYPES)[number];
export const ENQUIRY_LABELS: Record<EnquiryType, [string, string]> = {
  teacher: ["Individual teacher enquiry", "Pertanyaan guru individu"],
  tuition: ["Tuition centre collaboration", "Kerjasama pusat tuisyen"],
  kindergarten: ["Kindergarten collaboration", "Kerjasama tadika"],
  institution: ["Institutional partnership", "Perkongsian institusi"],
  bulk: ["Bulk purchase enquiry", "Pertanyaan pembelian pukal"],
  adoption: ["Educational resource adoption", "Penggunaan sumber pendidikan"],
  pilot: ["Pilot educational programme", "Program pendidikan perintis"],
  feedback: ["Educator feedback", "Maklum balas pendidik"],
  content: ["Educational content collaboration", "Kerjasama kandungan pendidikan"],
  strategic: ["Strategic business partnership", "Perkongsian strategik perniagaan"],
  general: ["General enquiry", "Pertanyaan am"],
};
