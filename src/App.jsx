import { useState } from "react";
import Compteur from "./components/Compteur.jsx";
import Header from "./components/Header.jsx";
import Card from "./components/Card.jsx";
import TaskItem from "./components/TaskItem.jsx";
import TaskList from "./components/TaskList.jsx";
import Footer from "./components/Footer.jsx";
import Button from "./components/Button.jsx";

function App() {
  const [theme, setTheme] = useState("light");
  const sampleTasks = [
    {
      id: "1",
      title: "Réviser le cours d’IHM",
      priority: "haute",
      done: false,
    },
    { id: "2", title: "Coder le TP React", priority: "normale", done: false },
    { id: "3", title: "Rendre le rapport", priority: "basse", done: true },
  ];

  function toggleTheme() {
    setTheme((prev) => (prev === "light" ? "dark" : "light"));
  }

  return (
    <main className={theme === "dark" ? "app dark" : "app"}>
      <Header title="TaskFlow" subtitle="Organisez vos journées" />

      <div style={{ marginBottom: "1rem" }}>
        <button className="btn" onClick={toggleTheme}>
          {theme === "light" ? "Passer en mode sombre" : "Passer en mode clair"}
        </button>
      </div>

      <Compteur />

      <Card title="Mes tâches">
        <TaskList tasks={sampleTasks} />
        <ul className="task-list">
          <TaskItem title="Réviser le cours d’IHM" priority="haute" />
          <TaskItem title="Coder le TP React" />
          <TaskItem title="Rendre le rapport" priority="basse" done={true} />
        </ul>
      </Card>

      <div style={{ display: "flex", gap: "0.5rem", marginBottom: "1rem" }}>
        <Button variant="primary" onClick={() => alert("Principal")}>
          Principal
        </Button>
        <Button variant="secondary" onClick={() => alert("Secondaire")}>
          Secondaire
        </Button>
        <Button variant="danger" onClick={() => alert("Danger")}>
          Supprimer
        </Button>
      </div>

      <Footer remaining={2} />
    </main>
  );
}

export default App;
