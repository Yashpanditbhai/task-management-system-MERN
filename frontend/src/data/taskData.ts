import * as Yup from "yup";

/* ================= TYPES ================= */

export type TaskField = {
  name: string;
  label: string;
  type?: string;
  placeholder?: string;
  as?: "input" | "textarea" | "select";
  options?: { label: string; value: string }[];
  required?: boolean;
};

/* ================= INITIAL VALUES ================= */

export const taskInitialValues = {
  title: "",
  description: "",
  status: "pending",
};

/* ================= VALIDATION ================= */

export const taskValidationSchema = Yup.object({
  title: Yup.string().required("Title is required"),
  description: Yup.string().max(200, "Max 200 characters"),
  status: Yup.string()
    .oneOf(["pending", "completed"])
    .required("Status is required"),
});

/* ================= FIELD CONFIG ================= */

export const taskFields: TaskField[] = [
  {
    name: "title",
    label: "Title",
    type: "text",
    placeholder: "Enter task title",
    required: true,
  },
  {
    name: "description",
    label: "Description",
    as: "textarea",
    placeholder: "Enter task description",
  },
  {
    name: "status",
    label: "Status",
    as: "select",
    required: true,
    options: [
      { label: "Pending", value: "pending" },
      { label: "Completed", value: "completed" },
    ],
  },
];
