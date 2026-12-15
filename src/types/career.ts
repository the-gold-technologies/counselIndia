/** Job openings come from Admin → Job Openings (admin /api/job-openings). */
export interface JobOpening {
  id: string;
  title: string;
  summary: string;
  /** Plain text. Lines starting "### " are headings, "- " are bullet points. */
  description: string;
  applyUrl: string;
}
