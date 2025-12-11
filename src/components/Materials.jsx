// src/Materials.jsx
import { useState } from "react";

export default function Materials() {
  const initial = [
    {
      id: 1,
      week: "Week 1",
      title: "Introduction to HCI",
      summary:
        "Pengenalan dasar Human–Computer Interaction, sejarah singkat, dan konsep utama yang sering dipakai dalam desain antarmuka.",
      status: "completed",
    },
    {
      id: 2,
      week: "Week 2",
      title: "UI Principles",
      summary:
        "Visibility, feedback, consistency — prinsip dasar desain antarmuka yang membantu pengguna memahami sistem lebih cepat.",
      status: "completed",
    },
    {
      id: 3,
      week: "Week 3",
      title: "Interaction Design",
      summary:
        "Pattern, affordance, and recognition over recall. Cara merancang alur interaksi yang meminimalkan beban kognitif.",
      status: "in-progress",
    },
    {
      id: 4,
      week: "Week 4",
      title: "Usability Testing",
      summary:
        "Metode evaluasi: heuristic evaluation, user testing, dan cara merancang skrip pengujian sederhana.",
      status: "locked",
    },
  ];

  const [materials, setMaterials] = useState(initial);
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState(null);

  function openMaterial(item) {
    setActive(item);
    setOpen(true);
  }

  function closeModal() {
    setOpen(false);
    setActive(null);
  }

  function markCompleted(id) {
    setMaterials((prev) =>
      prev.map((m) => (m.id === id ? { ...m, status: "completed" } : m))
    );
  }

  function statusBadge(s) {
    if (s === "completed")
      return (
        <span className="inline-flex items-center gap-1 px-3 py-1 text-sm font-medium rounded-full bg-emerald-100 text-emerald-800">
          ✅ Completed
        </span>
      );
    if (s === "in-progress")
      return (
        <span className="inline-flex items-center gap-1 px-3 py-1 text-sm font-medium rounded-full bg-yellow-100 text-yellow-800">
          ⚙️ In progress
        </span>
      );
    return (
      <span className="inline-flex items-center gap-1 px-3 py-1 text-sm font-medium rounded-full bg-gray-100 text-gray-700">
        🔒 Locked
      </span>
    );
  }

  return (
    <div className="max-w-4xl mx-auto px-6 py-10">
      <h2 className="text-2xl font-bold mb-3 flex items-center gap-3">
        <span>📚</span> Learning Materials
      </h2>
      <p className="text-sm text-gray-600 mb-6">
        Akses materi kuliah dan ringkasan per minggu. Buka item untuk melihat
        ringkasan lengkap.
      </p>

      <div className="space-y-4">
        {materials.map((m) => (
          <div
            key={m.id}
            className="bg-white border rounded-lg shadow-sm p-4 flex items-start justify-between"
          >
            <div>
              <div className="flex items-center gap-3">
                <div className="text-lg">{m.week}</div>
                <div className="text-xl font-semibold">{m.title}</div>
              </div>
              <p className="text-sm text-gray-500 mt-2 line-clamp-2">
                {m.summary}
              </p>
              <div className="mt-3">{statusBadge(m.status)}</div>
            </div>

            <div className="flex flex-col items-end gap-2">
              <button
                onClick={() => openMaterial(m)}
                className="px-3 py-1.5 bg-indigo-600 text-white rounded hover:bg-indigo-700"
              >
                Open →
              </button>

              {m.status !== "locked" ? (
                <button
                  onClick={() => markCompleted(m.id)}
                  className="text-sm px-3 py-1 border rounded hover:bg-gray-50"
                >
                  Mark completed
                </button>
              ) : (
                <div className="text-xs text-gray-400 px-3 py-1">Locked</div>
              )}
            </div>
          </div>
        ))}
      </div>

      {/* Modal */}
      {open && active && (
        <div
          role="dialog"
          aria-modal="true"
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 p-4"
        >
          <div className="bg-white rounded-lg shadow-xl w-full max-w-2xl p-6">
            <div className="flex items-start justify-between">
              <div>
                <h3 className="text-xl font-bold">{active.title}</h3>
                <div className="text-sm text-gray-500">{active.week}</div>
              </div>
              <button
                onClick={closeModal}
                className="text-gray-500 hover:text-gray-700"
                aria-label="Close"
              >
                ✖
              </button>
            </div>

            <div className="mt-4 text-gray-700">
              <p>{active.summary}</p>

              <div className="mt-4">
                <h4 className="font-semibold">Learning outcomes</h4>
                <ul className="list-disc list-inside text-sm text-gray-600 mt-2">
                  <li>Memahami konsep dasar HCI</li>
                  <li>Mengaplikasikan prinsip UI dasar</li>
                  <li>Mendesain interaksi yang mengurangi beban kognitif</li>
                </ul>
              </div>

              <div className="mt-4">
                <h4 className="font-semibold">Resources</h4>
                <ul className="mt-2 space-y-1">
                  <li className="text-sm text-indigo-600">• Slide kuliah (PDF)</li>
                  <li className="text-sm text-indigo-600">• Artikel referensi</li>
                </ul>
              </div>
            </div>

            <div className="mt-6 flex justify-end gap-3">
              {active.status !== "locked" && (
                <button
                  onClick={() => {
                    markCompleted(active.id);
                    closeModal();
                  }}
                  className="px-4 py-2 bg-emerald-600 text-white rounded"
                >
                  Mark Completed
                </button>
              )}
              <button
                onClick={closeModal}
                className="px-4 py-2 border rounded hover:bg-gray-50"
              >
                Close
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
