
export default function StatsCards({ tasks }) {
  const completed = tasks.filter(t => t.status === 'Done').length

  return (
    <div className="grid md:grid-cols-3 gap-4 mb-8">
      <div className="bg-white p-6 rounded-2xl shadow">
        <h2 className="font-bold text-lg">Total Tasks</h2>
        <p className="text-4xl mt-2">{tasks.length}</p>
      </div>

      <div className="bg-white p-6 rounded-2xl shadow">
        <h2 className="font-bold text-lg">Completed</h2>
        <p className="text-4xl mt-2">{completed}</p>
      </div>

      <div className="bg-white p-6 rounded-2xl shadow">
        <h2 className="font-bold text-lg">Pending</h2>
        <p className="text-4xl mt-2">{tasks.length - completed}</p>
      </div>
    </div>
  )
}
