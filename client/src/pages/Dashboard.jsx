import { useEffect, useState } from "react";
import API from "../services/api";
import { useDispatch, useSelector } from "react-redux";
import {
  setTasks,
  addTask,
  updateTask,
  deleteTask,
} from "../features/taskSlice";
import { useNavigate } from "react-router-dom";

export default function Dashboard() {
  const user = useSelector((state) => state.auth.user);
  const tasks = useSelector((state) => state.tasks.items);
  const dispatch = useDispatch();
  const navigate = useNavigate();

  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [priority, setPriority] = useState("alacsony");
  const [status, setStatus] = useState("folyamatban");
  const [dueDate, setDueDate] = useState("");
  const [search, setSearch] = useState("");
  const [editingId, setEditingId] = useState(null);
  const [selectedTask, setSelectedTask] = useState(null);

  const [showInProgress, setShowInProgress] = useState(false);
  const [showCompleted, setShowCompleted] = useState(false);

  const [show3Days, setShow3Days] = useState(false);
  const [show5Days, setShow5Days] = useState(false);
  const [show10Days, setShow10Days] = useState(false);


  const fetchTasks = async () => {
    const res = await API.get("/tasks");
    dispatch(setTasks(res.data));
  };

  useEffect(() => {
    fetchTasks();
  }, []);

  const handleLogout = () => {
    localStorage.removeItem("token");
    navigate("/login");
  };


  const handleSave = async () => {
    if (!title.trim()) return;

    const payload = { title, description, priority, status, dueDate };

    if (editingId) {
      await API.put(`/tasks/${editingId}`, payload);

      const updatedTask = { id: editingId, ...payload };

      dispatch(updateTask(updatedTask));

      if (selectedTask?.id === editingId) {
        setSelectedTask(updatedTask);
      }
    } else {
      const res = await API.post("/tasks", payload);
      dispatch(addTask({ id: res.data.id, ...payload }));
    }

    setTitle("");
    setDescription("");
    setDueDate("");
    setEditingId(null);
  };

  const handleDelete = async (id) => {
    await API.delete(`/tasks/${id}`);
    dispatch(deleteTask(id));

    if (selectedTask?.id === id) {
      setSelectedTask(null);
    }
  };

  const filtered = tasks.filter((t) => {
    const matchesSearch = (t.title || "")
      .toLowerCase()
      .includes(search.toLowerCase());

    const today = new Date();
    const due = new Date(t.dueDate);

    today.setHours(0, 0, 0, 0);
    due.setHours(0, 0, 0, 0);

    const diff = Math.round((due - today) / (1000 * 60 * 60 * 24));

    let statusMatch = true;
    let dateMatch = true;

    if (showInProgress || showCompleted) {
      statusMatch = false;

      if (showInProgress && t.status === "folyamatban") {
        statusMatch = true;
      }

      if (showCompleted && t.status === "elkészült") {
        statusMatch = true;
      }
    }

    if (show3Days || show5Days || show10Days) {
      dateMatch = false;

      if (show3Days && diff <= 3 && diff >= 0) {
        dateMatch = true;
      }

      if (show5Days && diff <= 5 && diff >= 0) {
        dateMatch = true;
      }

      if (show10Days && diff <= 10 && diff >= 0) {
        dateMatch = true;
      }
    }

    return matchesSearch && statusMatch && dateMatch;
  });

  const getRemainingText = (task) => {
    if (!task.dueDate) return "";

    const today = new Date();
    const due = new Date(task.dueDate);

    today.setHours(0, 0, 0, 0);
    due.setHours(0, 0, 0, 0);

    const diff = Math.round((due - today) / (1000 * 60 * 60 * 24));

    if (task.status === "elkészült") return "✔ Elkészült";
    if (diff > 0) return `🟢 ${diff} nap maradt`;
    if (diff === 0) return "🟡 Ma jár le";
    return `🔴 ${Math.abs(diff)} napja túllépted`;
  };

  return (
    <div className="p-6 max-w-6xl mx-auto space-y-6">


      <div className="space-y-2">


        <div className="text-center">
          <h1 className="text-5xl font-extrabold">
            FeladatTár
          </h1>
        </div>

        <div className="text-center">
          <h2 className="text-2xl font-bold">
            Üdv {user?.username}
          </h2>
        </div>

      </div>


      <div className="bg-white p-4 rounded shadow space-y-3">

        <div className="grid grid-cols-4 gap-2">
          <input
            className="border p-2"
            placeholder="Feladat neve"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
          />

          <input
            type="date"
            className="border p-2"
            value={dueDate}
            onChange={(e) => setDueDate(e.target.value)}
          />

          <select
            className="border p-2"
            value={priority}
            onChange={(e) => setPriority(e.target.value)}
          >
            <option>alacsony</option>
            <option>közepes</option>
            <option>magas</option>
          </select>

          <select
            className="border p-2"
            value={status}
            onChange={(e) => setStatus(e.target.value)}
          >
            <option>folyamatban</option>
            <option>elkészült</option>
          </select>
        </div>


        <textarea
          className="border p-2 w-full h-28 resize-none"
          placeholder="Leírás (max 500 karakter)"
          maxLength={500}
          value={description}
          onChange={(e) => setDescription(e.target.value)}
        />

        <div className="flex justify-center">
          <button
            onClick={handleSave}
            className="bg-black text-white px-6 py-2 rounded"
          >
            {editingId ? "Módosítás" : "Hozzáadás"}
          </button>
        </div>

      </div>

      <div className="grid grid-cols-2 gap-4">

        <div className="border rounded bg-gray-50 p-4 h-[420px] flex flex-col">

          <div className="text-5xl font-black bg-black text-white text-center rounded py-3 border-b pb-2 mb-2">
            Teljes nézet
          </div>

          <div className="flex-1 overflow-y-auto">
            {selectedTask ? (
              <div className="space-y-2">

                <div>
                  <b>Név:</b> {selectedTask.title}
                </div>

                <div>
                  <div className="font-bold mb-1">
                    Leírás:
                  </div>

                  <div className="border rounded p-2 bg-white max-h-40 overflow-y-auto whitespace-pre-wrap break-words">
                    {selectedTask.description}
                  </div>
                </div>

                <div>
                  <b>Fontosság:</b> {selectedTask.priority}
                </div>

                <div>
                  <b>Státusz:</b> {selectedTask.status}
                </div>

                <div>
                  <b>Határidő:</b> {selectedTask.dueDate}
                </div>

                <div className="font-bold mt-2">
                  {getRemainingText(selectedTask)}
                </div>

                <div className="mt-3 space-x-3">

                  <button
                    className="text-blue-600"
                    onClick={() => {
                      setTitle(selectedTask.title);
                      setDescription(selectedTask.description);
                      setPriority(selectedTask.priority);
                      setStatus(selectedTask.status);
                      setDueDate(selectedTask.dueDate);
                      setEditingId(selectedTask.id);
                    }}
                  >
                    Szerkesztés
                  </button>

                  <button
                    className="text-red-600"
                    onClick={() => handleDelete(selectedTask.id)}
                  >
                    Törlés
                  </button>

                </div>

              </div>
            ) : (
              <div className="text-gray-500">
                Válassz ki egy feladatot
              </div>
            )}
          </div>
        </div>


        <div className="border rounded bg-white p-4 h-[420px] flex flex-col">

          <div className="text-5xl font-black bg-black text-white text-center rounded py-3 border-b pb-2 mb-2">
            Feladatlista
          </div>

          <input
            className="border p-2 mb-2"
            placeholder="Keresés..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />

          <div className="flex gap-8 mb-3 flex-wrap">

            <label className="flex items-center gap-2">
              <input
                type="checkbox"
                checked={showInProgress}
                onChange={(e) => setShowInProgress(e.target.checked)}
              />
              folyamatban
            </label>

            <label className="flex items-center gap-2">
              <input
                type="checkbox"
                checked={showCompleted}
                onChange={(e) => setShowCompleted(e.target.checked)}
              />
              elkészült
            </label>

            <label className="flex items-center gap-2">
              <input
                type="checkbox"
                checked={show3Days}
                onChange={(e) => setShow3Days(e.target.checked)}
              />
              3 napon belül lejár
            </label>

            <label className="flex items-center gap-2">
              <input
                type="checkbox"
                checked={show5Days}
                onChange={(e) => setShow5Days(e.target.checked)}
              />
              5 napon belül lejár
            </label>

            <label className="flex items-center gap-2">
              <input
                type="checkbox"
                checked={show10Days}
                onChange={(e) => setShow10Days(e.target.checked)}
              />
              10 napon belül lejár
            </label>

          </div>

          <div className="flex-1 overflow-y-auto space-y-2">

            {filtered.map((t) => (
              <div
                key={t.id}
                onClick={() => setSelectedTask(t)}
                className="p-2 border rounded cursor-pointer hover:bg-gray-100"
              >
                <div className="font-bold">
                  {t.title}
                </div>

                <div className="text-xs text-gray-500">
                  {t.priority} • {t.status}
                </div>

                <div className="text-sm font-semibold mt-1">
                  {getRemainingText(t)}
                </div>
              </div>
            ))}

          </div>
        </div>

      </div>

    
      <div className="flex justify-center pt-2">
        <button
          onClick={handleLogout}
          className="bg-black text-white px-6 py-2 rounded"
        >
          Kilépés
        </button>
      </div>

    </div>
  );
}