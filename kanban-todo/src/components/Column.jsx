import Task from "./Task";

export default function Column({
  title,
  status,
  tasks,
  move,
  del,
  edit,
  setMeta,
}) {
  const filtered = tasks.filter((t) => t.status === status);

  return (
    <section className="column">
      <h2>{title}</h2>

      {filtered.length === 0 ? (
        <p className="empty">Sem tarefas aqui ainda.</p>
      ) : (
        filtered.map((task) => (
          <Task
            key={task.id}
            task={task}
            move={move}
            del={del}
            edit={edit}
            setMeta={setMeta}
          />
        ))
      )}
    </section>
  );
}
