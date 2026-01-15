import { useEffect, useMemo, useState } from "react";
import Column from "./Column";

const STORAGE_KEY = "tasks_v2";

function loadTasks() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    return raw ? JSON.parse(raw) : [];
  } catch {
    return [];
  }
}

export default function Board() {
  const [tasks, setTasks] = useState(loadTasks());

  // form
  const [title, setTitle] = useState("");
  const [priority, setPriority] = useState("medium");
  const [dueDate, setDueDate] = useState("");
  const [tagsText, setTagsText] = useState("");

  // ui
  const [search, setSearch] = useState("");
  const [filterPriority, setFilterPriority] = useState("all");
  const [filterStatus, setFilterStatus] = useState("all");

  useEffect(() => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(tasks));
  }, [tasks]);

  function normalizeTags(text) {
    // "estudo, trabalho  , saúde" -> ["estudo","trabalho","saúde"]
    return text
      .split(",")
      .map((t) => t.trim())
      .filter(Boolean)
      .slice(0, 6);
  }

  function addTask() {
    if (!title.trim()) return;

    const newTask = {
      id: Date.now(),
      title: title.trim(),
      status: "todo",
      priority,
      dueDate: dueDate || "",
      tags: normalizeTags(tagsText),
      createdAt: new Date().toISOString(),
    };

    setTasks((prev) => [newTask, ...prev]);
    setTitle("");
    setPriority("medium");
    setDueDate("");
    setTagsText("");
  }

  function moveTask(id, status) {
    setTasks((prev) => prev.map((t) => (t.id === id ? { ...t, status } : t)));
  }

  function deleteTask(id) {
    const ok = confirm("Tem certeza que deseja excluir esta tarefa?");
    if (!ok) return;
    setTasks((prev) => prev.filter((t) => t.id !== id));
  }

  function editTask(id, newTitle) {
    const t = newTitle.trim();
    if (!t) return;
    setTasks((prev) =>
      prev.map((task) => (task.id === id ? { ...task, title: t } : task))
    );
  }

  function setTaskMeta(id, patch) {
    setTasks((prev) => prev.map((t) => (t.id === id ? { ...t, ...patch } : t)));
  }

  const visibleTasks = useMemo(() => {
    const s = search.trim().toLowerCase();

    return tasks.filter((t) => {
      const matchesSearch =
        !s ||
        t.title.toLowerCase().includes(s) ||
        (t.tags || []).some((tag) => tag.toLowerCase().includes(s));

      const matchesPriority =
        filterPriority === "all" || t.priority === filterPriority;
      const matchesStatus = filterStatus === "all" || t.status === filterStatus;

      return matchesSearch && matchesPriority && matchesStatus;
    });
  }, [tasks, search, filterPriority, filterStatus]);

  const counts = useMemo(() => {
    const c = { todo: 0, doing: 0, done: 0 };
    for (const t of visibleTasks) c[t.status]++;
    return c;
  }, [visibleTasks]);

  return (
    <>
      {/* Toolbar */}
      <div className="toolbar">
        <input
          className="search"
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          placeholder="Buscar por título ou tag…"
        />

        <select
          value={filterPriority}
          onChange={(e) => setFilterPriority(e.target.value)}
        >
          <option value="all">Todas prioridades</option>
          <option value="high">Alta</option>
          <option value="medium">Média</option>
          <option value="low">Baixa</option>
        </select>

        <select
          value={filterStatus}
          onChange={(e) => setFilterStatus(e.target.value)}
        >
          <option value="all">Todos status</option>
          <option value="todo">To do</option>
          <option value="doing">Doing</option>
          <option value="done">Done</option>
        </select>
      </div>

      {/* Add Task */}
      <div className="add-task advanced">
        <input
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          placeholder="Título da tarefa…"
        />

        <select value={priority} onChange={(e) => setPriority(e.target.value)}>
          <option value="high">Alta</option>
          <option value="medium">Média</option>
          <option value="low">Baixa</option>
        </select>

        <input
          type="date"
          value={dueDate}
          onChange={(e) => setDueDate(e.target.value)}
        />

        <input
          value={tagsText}
          onChange={(e) => setTagsText(e.target.value)}
          placeholder="Tags (separe por vírgula)"
        />

        <button onClick={addTask}>Adicionar</button>
      </div>

      {/* Board */}
      <div className="board">
        <Column
          title={`To do (${counts.todo})`}
          status="todo"
          tasks={visibleTasks}
          move={moveTask}
          del={deleteTask}
          edit={editTask}
          setMeta={setTaskMeta}
        />
        <Column
          title={`Doing (${counts.doing})`}
          status="doing"
          tasks={visibleTasks}
          move={moveTask}
          del={deleteTask}
          edit={editTask}
          setMeta={setTaskMeta}
        />
        <Column
          title={`Done (${counts.done})`}
          status="done"
          tasks={visibleTasks}
          move={moveTask}
          del={deleteTask}
          edit={editTask}
          setMeta={setTaskMeta}
        />
      </div>
    </>
  );
}
