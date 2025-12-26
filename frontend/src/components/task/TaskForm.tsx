import { Formik, Form } from "formik";
import FormInput from "../FormInput";
import { taskInitialValues, taskValidationSchema, taskFields } from "../../data/taskData";
import type { TaskFormValues } from "../../types/taskTypes";

type Props = {
  editTask: any;
  onSubmit: (values: TaskFormValues) => void;
  onCancel: () => void;
};

const TaskForm = ({ editTask, onSubmit, onCancel }: Props) => {
  return (
    <Formik
      initialValues={
        editTask
          ? {
              title: editTask.title,
              description: editTask.description,
              status: editTask.status,
            }
          : taskInitialValues
      }
      validationSchema={taskValidationSchema}
      enableReinitialize
      onSubmit={(values, { resetForm }) => {
        onSubmit(values);
        resetForm();
      }}
    >
      <Form className="bg-white p-4 rounded-lg shadow mb-6 space-y-4">
        {editTask && (
          <div className="text-sm text-gray-500">
            <span className="font-medium">Task ID:</span> {editTask._id}
          </div>
        )}

        {taskFields.map((field) => (
          <FormInput key={field.name} {...field} />
        ))}

        <div className="flex gap-3">
          <button
            type="submit"
            className="bg-indigo-600 rounded-lg cursor-pointer text-white px-2 py-2 hover:bg-indigo-700 transition"
          >
            {editTask ? "Update Task" : "Add Task"}
          </button>

          {editTask && (
            <button type="button" onClick={onCancel} className="px-2 py-1 rounded-lg border">
              Cancel
            </button>
          )}
        </div>
      </Form>
    </Formik>
  );
};

export default TaskForm;
