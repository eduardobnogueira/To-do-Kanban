import { useMemo, useState } from "react";

function formatDate(iso) {
  if (!iso) return "";
  // iso: "2026-01-20"
  const [y, m, d] = iso.split("-");
  return `${d}/${m}/${y}`;
}

export default function Task({ task, move, del, edit }) {
  const [isEditing, setIsEditing] = useState(false);
  const [draft, setDraft] = useState(task.title);

  const priorityLabel = useMemo(() => {
    if (task.priority === "high") return "Alta";
    if (task.priority === "low") return "Baixa";
    return "Média";
  }, [task.priority]);

  function saveEdit() {
    edit(task.id, draft);
    setIsEditing(false);
  }

  return (
    <div className={`task prio-${task.priority}`}>
      <div className="task-top">
        <span className="badge">{priorityLabel}</span>
        {task.dueDate ? (
          <span className="due">📅 {formatDate(task.dueDate)}</span>
        ) : null}
      </div>

      {!isEditing ? (
        <p
          className="title"
          onDoubleClick={() => setIsEditing(true)}
          title="Duplo clique para editar"
        >
          {task.title}
        </p>
      ) : (
        <div className="edit-row">
          <input value={draft} onChange={(e) => setDraft(e.target.value)} />
          <button onClick={saveEdit}>Salvar</button>
          <button
            onClick={() => {
              setDraft(task.title);
              setIsEditing(false);
            }}
          >
            Cancelar
          </button>
        </div>
      )}

      {task.tags?.length ? (
        <div className="tags">
          {task.tags.map((t, i) => (
            <span key={i} className="tag">
              #{t}
            </span>
          ))}
        </div>
      ) : null}

      <div className="actions">
        {task.status !== "todo" && (
          <button onClick={() => move(task.id, "todo")}>←</button>
        )}
        {task.status === "todo" && (
          <button onClick={() => move(task.id, "doing")}>→</button>
        )}
        {task.status === "doing" && (
          <button onClick={() => move(task.id, "done")}>→</button>
        )}

        <button onClick={() => setIsEditing(true)}>✏️</button>
        <button onClick={() => del(task.id)}>🗑️</button>
      </div>
    </div>
  );
}
