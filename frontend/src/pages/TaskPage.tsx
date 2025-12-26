import { useEffect } from "react";
import { useAppDispatch, useAppSelector } from "../hooks/reduxHooks";

import { getTasks } from "../store/tasks/getTasksSlice";
import { createTask } from "../store/tasks/createTaskSlice";
import { updateTask } from "../store/tasks/updateTaskSlice";
import { deleteTask } from "../store/tasks/deleteTaskSlice";

import { openTaskModal, openEditTaskModal, closeTaskModal } from "../store/ui/uiSlice";

import TaskForm from "../components/task/TaskForm";
import TaskList from "../components/task/TaskList";
import CustomModal from "../components/CustomModal";
import type { TaskFormValues } from "../types/taskTypes";
import { StatCard } from "../components/ui/StatCard";

const TaskPage = () => {
  const dispatch = useAppDispatch();

  const tasks = useAppSelector((state) => state.getTasks.list);
  const { isTaskModalOpen, editTask } = useAppSelector((state) => state.ui);

  useEffect(() => {
    dispatch(getTasks());
  }, [dispatch]);

  const handleSubmit = async (values: TaskFormValues) => {
    if (editTask) {
      await dispatch(updateTask({ id: editTask._id, data: values }));
    } else {
      await dispatch(createTask(values));
    }

    dispatch(closeTaskModal());
    dispatch(getTasks());
  };

  const handleDelete = async (id: string) => {
    await dispatch(deleteTask(id));
    dispatch(getTasks());
  };

  return (
    <div>
      {/* HEADER */}
      {/* PAGE HEADER */}
      <div className="mb-8 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h2 className="text-3xl font-bold text-gray-900">Your Tasks</h2>
          <p className="text-sm text-gray-500 mt-1">Manage your work efficiently</p>
        </div>

        <button
          onClick={() => dispatch(openTaskModal())}
          className="
      inline-flex items-center gap-2
      rounded-xl
      bg-gradient-to-r from-indigo-600 to-violet-600
      px-5 py-2.5
      text-sm font-medium text-white
      shadow
      hover:opacity-90
      transition
      cursor-pointer
    "
        >
          <span className="text-lg">＋</span>
          Create Task
        </button>
      </div>

      {/* STATS */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mb-8">
        <StatCard label="Total Tasks" value={tasks.length} color="indigo" />
        <StatCard label="Pending" value={tasks.filter((t) => t.status === "pending").length} color="yellow" />
        <StatCard label="Completed" value={tasks.filter((t) => t.status === "completed").length} color="green" />
      </div>

      {/* LIST */}
      <TaskList tasks={tasks} onEdit={(task) => dispatch(openEditTaskModal(task))} onDelete={handleDelete} />

      {/* MODAL */}
      <CustomModal
        isOpen={isTaskModalOpen}
        onClose={() => dispatch(closeTaskModal())}
        title={editTask ? "Edit Task" : "Create Task"}
      >
        <TaskForm editTask={editTask} onSubmit={handleSubmit} onCancel={() => dispatch(closeTaskModal())} />
      </CustomModal>
    </div>
  );
};

export default TaskPage;
