import type { JSONContent } from "@tiptap/react";

const token = (value: string, kind: "default" | "compliance" = "default"): JSONContent => ({
  type: "dynamicToken",
  attrs: { value, kind },
});

const text = (value: string): JSONContent => ({ type: "text", text: value });

// This is template content: tokens are placeholders saved with the letter template.
// A final generated employee-specific letter would replace these tokens with resolved values.
export const sampleLetterContent: JSONContent = {
  type: "doc",
  content: [
    {
      type: "paragraph",
      attrs: { textAlign: "right" },
      content: [text("Date: June 19, 2026")],
    },
    {
      type: "heading",
      attrs: { level: 1, textAlign: "left" },
      content: [text("Offer of Employment")],
    },
    {
      type: "paragraph",
      content: [text("Dear "), token("employee_name"), text(",")],
    },
    {
      type: "paragraph",
      content: [
        text("We are delighted to offer you the position of "),
        token("job_title"),
        text(" in the "),
        token("department"),
        text(" department at Letter Curator. We were impressed with your background, experience, and the clarity you brought to the interview process."),
      ],
    },
    {
      type: "paragraph",
      content: [
        text("Your joining date is scheduled for "),
        token("joining_date"),
        text(". You will report directly to "),
        token("manager_name"),
        text(", who will help coordinate your onboarding plan and first-week priorities."),
      ],
    },
    {
      type: "paragraph",
      content: [
        text("As part of this offer, we are pleased to offer you an annual base salary of "),
        token("annual_salary"),
        text(", payable in accordance with the company's standard payroll practice."),
      ],
    },
    {
      type: "paragraph",
      content: [
        text("This offer is contingent upon the successful completion of "),
        token("background_check", "compliance"),
        text(" and any other required onboarding documentation."),
      ],
    },
    {
      type: "paragraph",
      content: [text("Sincerely,")],
    },
    {
      type: "signatureAnchor",
      attrs: { anchorId: "primary-signature" },
    },
    {
      type: "paragraph",
      content: [text("____________________________")],
    },
    {
      type: "paragraph",
      content: [text("Director of Human Resources"), { type: "hardBreak" }, text("Letter Curator Workspace")],
    },
  ],
};
