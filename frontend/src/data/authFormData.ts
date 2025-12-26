import * as Yup from "yup";

export type AuthField = {
  name: string;
  label: string;
  type: string;
  placeholder: string;
  required?: boolean;
};

export const loginInitialValues = {
  email: "",
  password: "",
};

export const registerInitialValues = {
  name: "",
  email: "",
  password: "",
};

export const loginSchema = Yup.object({
  email: Yup.string().email("Invalid email").required("Email is required"),
  password: Yup.string().min(6, "Minimum 6 characters").required("Password is required"),
});

export const registerSchema = Yup.object({
  name: Yup.string().required("Name is required"),
  email: Yup.string().email("Invalid email").required("Email is required"),
  password: Yup.string().min(6, "Minimum 6 characters").required("Password is required"),
});

export const loginFields: AuthField[] = [
  {
    name: "email",
    label: "Email",
    type: "email",
    placeholder: "yash@example.com",
    required: true,
  },
  {
    name: "password",
    label: "Password",
    type: "password",
    placeholder: "••••••••",
    required: true,
  },
];

export const registerFields: AuthField[] = [
  {
    name: "name",
    label: "Name",
    type: "text",
    placeholder: "Yash Dubey",
     required: true,
  },
  ...loginFields,
];
