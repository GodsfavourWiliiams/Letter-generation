export type TokenCategory = "Employee Identity" | "Role Details" | "Compensation" | "Compliance";

export type DynamicToken = {
  label: string;
  value: string;
  description: string;
  category: TokenCategory;
  kind?: "default" | "compliance";
};

export const dynamicTokens: DynamicToken[] = [
  {
    label: "Employee Name",
    value: "employee_name",
    description: "Full legal name of the recipient.",
    category: "Employee Identity",
  },
  {
    label: "Job Title",
    value: "job_title",
    description: "Accepted role or position title.",
    category: "Role Details",
  },
  {
    label: "Joining Date",
    value: "joining_date",
    description: "Expected first day of employment.",
    category: "Role Details",
  },
  {
    label: "Annual Salary",
    value: "annual_salary",
    description: "Yearly base compensation.",
    category: "Compensation",
  },
  {
    label: "Department",
    value: "department",
    description: "Team or business unit.",
    category: "Role Details",
  },
  {
    label: "Manager Name",
    value: "manager_name",
    description: "Direct manager or reporting lead.",
    category: "Employee Identity",
  },
  {
    label: "Background Check",
    value: "background_check",
    description: "Conditional compliance requirement.",
    category: "Compliance",
    kind: "compliance",
  },
];
