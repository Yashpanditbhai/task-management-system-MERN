import TaskCard from "./TaskCard";

type Props = {
  tasks: any[];
  onEdit: (task: any) => void;
  onDelete: (id: string) => void;
};

const TaskList = ({ tasks, onEdit, onDelete }: Props) => {
  if (tasks.length === 0) {
    return <p className="text-center text-gray-500 mt-10">No tasks found. Add your first task </p>;
  }

  return (
    <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
      {tasks.map((task) => (
        <TaskCard key={task._id} task={task} onEdit={() => onEdit(task)} onDelete={() => onDelete(task._id)} />
      ))}
    </div>
  );
};

export default TaskList;
