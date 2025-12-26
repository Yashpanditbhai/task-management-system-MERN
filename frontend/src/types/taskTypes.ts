export type Task = {
  _id: string;
  title: string;
  description: string;
  status: "pending" | "completed";
  userId?: string;
  createdAt?: string;
  updatedAt?: string;
};


export type TaskFormValues = {
  title: string;
  description: string;
  status: "pending" | "completed";
};