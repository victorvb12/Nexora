import { useEffect, useState } from "react";

const MODULES = ["Dashboard", "Certificate Generator", "Template Library", "Email Draft", "Calendar",
  "Task Tracker", "Personal Chat", "AI Workspace", "Web Search", "Automation", "Settings"];
const SCHEDULE = [["09:30", "Team briefing"], ["11:00", "Training plan review"],
  ["14:00", "Orientation"], ["16:30", "Weekly report"]];

function loadTasks() {
  try {
    const saved = JSON.parse(localStorage.getItem("nx-tasks"));
    if (Array.isArray(saved)) return saved;
  } catch {}
  return [{ text: "Prepare training calendar", done: false }];
}

export default function App() {
  const [page, setPage] = useState("Dashboard");
  const [tasks, setTasks] = useState(loadTasks);
  const [text, setText] = useState("");

  useEffect(() => {
    try { localStorage.setItem("nx-tasks", JSON.stringify(tasks)); } catch {}
  }, [tasks]);

  const add = () => {
    if (!text.trim()) return;
    setTasks([...tasks, { text: text.trim(), done: false }]);
    setText("");
  };
  const toggle = (i) => setTasks(tasks.map((t, n) => (n === i ? { ...t, done: !t.done } : t)));

  return (
    <div className="shell">
      <nav>
        <h1>NEXORA</h1>
        {MODULES.map((m) => (
          <button key={m} className={m === page ? "on" : ""} onClick={() => setPage(m)}>{m}</button>
        ))}
      </nav>
      <main>
        <h2>{page}</h2>
        {page !== "Dashboard" ? (
          <section>This module is not built yet.</section>
        ) : (
          <>
            <p>Sample data only.</p>
            <div className="day">
              {SCHEDULE.map(([time, name]) => (
                <div key={time}><b>{time}</b>{name}</div>
              ))}
            </div>
            <section>
              <h3>Tasks</h3>
              {tasks.map((t, i) => (
                <label key={i} className={t.done ? "done" : ""}>
                  <input type="checkbox" checked={t.done} onChange={() => toggle(i)} />
                  {t.text}
                </label>
              ))}
              <div className="add">
                <input value={text} placeholder="Write a new task" aria-label="New task"
                  onChange={(e) => setText(e.target.value)}
                  onKeyDown={(e) => e.key === "Enter" && add()} />
                <button onClick={add}>Add task</button>
              </div>
            </section>
          </>
        )}
      </main>
    </div>
  );
}
