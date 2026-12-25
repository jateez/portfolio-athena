export type Experience = {
  title: string;
  organization: string;
  /** "YYYY-MM", optional if you just want "Present" */
  start?: string;
  /** "YYYY-MM", leave out if still ongoing */
  end?: string;
  description: string;
};

// Newest first.
export const experiences: Experience[] = [
  {
    title: "Software Engineer",
    organization: "Bank Rakyat Indonesia (BRI)",
    description:
      "I build the banking platform used daily by thousands of credit relationship managers.",
  },
  {
    title: "Honor Graduate and Scholarship Awardee",
    organization: "Hacktiv8 Full Stack JavaScript Program",
    start: "2024-05",
    end: "2024-09",
    description:
      "Awarded a full scholarship as the top candidate among 30+ participants, graduated with Honor, and had the final project recognized as the best project in the batch.",
  },
  {
    title: "Distinction Graduate in Cloud Computing",
    organization: "Bangkit Academy 2024 H1",
    start: "2024-02",
    end: "2024-07",
    description:
      "Chosen from 55,000 applicants to join Bangkit Cloud Computing path and graduated with distinction (Top 10%), among only 136 students recognized for exceptional achievement.",
  },
  {
    title: "Laboratory Assistant",
    organization: "Database Administration Laboratory",
    start: "2023-08",
    end: "2023-12",
    description:
      "Guided 40+ students in database administration, strengthening engagement and practical skills through supervised sessions, hands-on exercises, and one-on-one support.",
  },
];
