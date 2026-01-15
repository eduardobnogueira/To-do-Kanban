import Board from "./components/Board";

export default function App() {
  return (
    <div className="app">
      <div className="shell">
        <header>
          <div className="brand">
            <h1>Kanban de Tarefas</h1>
          </div>
          <div className="subtitle">Organize seu dia com simplicidade</div>
        </header>

        <main>
          <Board />
        </main>
      </div>
    </div>
  );
}
