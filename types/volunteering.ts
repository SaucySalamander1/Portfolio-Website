export interface Volunteering {
  organization: string;
  role: string;
  duration: string;
  description: string;
  type: "community" | "volunteering";
  achievements?: string[];
}