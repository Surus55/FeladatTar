
export default function TaskCard({ task, onDelete }) {
  return (
    <div className="bg-white p-6 rounded-2xl shadow">
      <div className="flex justify-between items-center">
        <div>
          <h2 className="text-xl font-bold">{task.title}</h2>
          <p>Status: {task.status}</p>
          <p>Priority: {task.priority}</p>
        </div>

        <button
          onClick={() => onDelete(task.id)}
          className="bg-red-500 text-white px-4 py-2 rounded"
        >
          Delete
        </button>
      </div>
    </div>
  )
}
