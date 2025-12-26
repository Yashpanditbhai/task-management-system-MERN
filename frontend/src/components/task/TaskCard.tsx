import { FaEdit } from "react-icons/fa";
import { MdDelete } from "react-icons/md";

const statusStyles: any = {
  completed: {
    badge: "bg-green-100 text-green-700",
    border: "border-l-green-500",
  },
  pending: {
    badge: "bg-yellow-100 text-yellow-700",
    border: "border-l-yellow-400",
  },
};

const TaskCard = ({ task, onEdit, onDelete }: any) => {
  const status = statusStyles[task.status];

  return (
    <div
      className={`
        group bg-white rounded-xl shadow-sm 
        p-5 flex flex-col justify-between
        hover:shadow-md transition
      `}
    >
      {/* TOP */}
      <div>
        <div className="flex items-start justify-between gap-3">
          <h3 className="text-lg font-semibold text-gray-900">{task.title}</h3>

          <span className={`px-3 py-1 text-xs rounded-full font-medium ${status.badge}`}>{task.status}</span>
        </div>

        {task.description && <p className="text-sm text-gray-600 mt-2 line-clamp-2">{task.description}</p>}
      </div>

      {/* ACTIONS */}
      <div className="flex justify-end gap-2 mt-4 opacity-0 group-hover:opacity-100 transition">
        <button onClick={onEdit} className="p-2 rounded-lg text-indigo-600 hover:bg-indigo-50 transition" title="Edit">
          <FaEdit />
        </button>

        <button onClick={onDelete} className="p-2 rounded-lg text-red-500 hover:bg-red-50 transition" title="Delete">
          <MdDelete />
        </button>
      </div>
    </div>
  );
};

export default TaskCard;
