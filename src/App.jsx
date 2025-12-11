// src/App.jsx  — REPLACE ENTIRE FILE WITH THIS
import { useEffect, useState } from "react";
import Home from "./components/Home.jsx";
import Materials from "./components/Materials.jsx";
import Quiz from "./components/Quiz.jsx";
import Progress from "./components/Progress.jsx";

export default function App() {
  const [route, setRoute] = useState("home"); // home | materials | progress
  const [quizOpen, setQuizOpen] = useState(false);
  const [user, setUser] = useState({
    name: "Mahasiswa",
    progress: 42,
    activity: [
      { id: 1, text: "Completed Week 1 Quiz", date: "10 Dec 2025", pct: 100 },
    ],
  });

  // Listen for global custom events from child components (Materials)
  useEffect(() => {
    function onMaterialCompleted(e) {
      const detail = e.detail || {};
      const newProgress =
        typeof detail.newProgress === "number"
          ? Math.max(user.progress, detail.newProgress)
          : Math.min(100, user.progress + (detail.inc || 5));

      setUser((u) => ({
        ...u,
        progress: newProgress,
        activity: [
          {
            id: Date.now(),
            text: detail.title ? `Completed ${detail.title}` : "Completed material",
            date: new Date().toLocaleDateString("en-GB", {
              day: "2-digit",
              month: "short",
              year: "numeric",
            }),
            pct: Math.round(newProgress),
          },
          ...u.activity,
        ],
      }));
    }

    window.addEventListener("materialCompleted", onMaterialCompleted);
    return () => window.removeEventListener("materialCompleted", onMaterialCompleted);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [user.progress]);

  // Handler when quiz completes
  function handleQuizComplete(percent) {
    setUser((u) => ({
      ...u,
      progress: Math.max(u.progress, percent),
      activity: [
        {
          id: Date.now(),
          text: `Completed Quiz (${percent}%)`,
          date: new Date().toLocaleDateString("en-GB", {
            day: "2-digit",
            month: "short",
            year: "numeric",
          }),
          pct: percent,
        },
        ...u.activity,
      ],
    }));
    alert(`Quiz selesai — progress diupdate menjadi ${percent}%`);
  }

  // Small helper to open quiz from header or Home
  function openQuiz() {
    setQuizOpen(true);
  }

  // Simple renderer for route
  function renderRoute() {
    if (route === "home")
      return <Home user={user} onQuizOpen={openQuiz} onNavigate={setRoute} />;
    if (route === "materials") return <Materials />;
    if (route === "progress") return <Progress user={user} />;
    return <Home user={user} onQuizOpen={openQuiz} onNavigate={setRoute} />;
  }

  return (
    <div className="min-h-screen bg-gray-100 text-gray-800">
      <header className="bg-white shadow">
        <div className="max-w-6xl mx-auto px-6 py-6 flex items-center justify-between">
          <div>
            <h1 className="text-2xl font-extrabold">E-Learning App</h1>
            <div className="text-sm text-gray-500">HCI Prototype Project</div>
          </div>

          <nav className="flex items-center gap-3">
            <button
              onClick={() => setRoute("home")}
              className={`px-4 py-2 rounded ${route === "home" ? "bg-indigo-600 text-white" : "bg-white"}`}
            >
              Home
            </button>
            <button
              onClick={() => setRoute("materials")}
              className={`px-4 py-2 rounded ${route === "materials" ? "bg-indigo-600 text-white" : "bg-white"}`}
            >
              Materials
            </button>
            <button
              onClick={() => setRoute("progress")}
              className={`px-4 py-2 rounded ${route === "progress" ? "bg-indigo-600 text-white" : "bg-white"}`}
            >
              Progress
            </button>

            {/* Quick quiz button in header */}
            <button
              onClick={openQuiz}
              className="ml-4 px-4 py-2 rounded bg-emerald-600 text-white hover:bg-emerald-700"
            >
              Open Quiz
            </button>
          </nav>

          <div className="text-sm text-gray-600">Welcome back, <strong>{user.name}</strong></div>
        </div>
      </header>

      <main className="max-w-6xl mx-auto px-6 py-8">
        {renderRoute()}
      </main>

      {/* Quiz modal rendered conditionally and receives onClose */}
      {quizOpen && (
        <Quiz
          onClose={() => setQuizOpen(false)}
          onComplete={(percent) => {
            handleQuizComplete(percent);
            setQuizOpen(false);
          }}
        />
      )}
    </div>
  );
}
