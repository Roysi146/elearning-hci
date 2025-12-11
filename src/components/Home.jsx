export default function Home({ user, onQuizOpen, onNavigate }) {
  return (
    <main className="max-w-6xl mx-auto px-6 py-10">
      {/* Hero Section */}
      <section className="mb-10">
        <div className="bg-gradient-to-br from-indigo-600 via-indigo-700 to-purple-700 text-white rounded-2xl p-12 shadow-lg">
          <div className="flex items-center justify-between">
            <div className="flex-1">
              <h2 className="text-5xl font-extrabold mb-4 leading-tight">Belajar lebih fokus 🚀</h2>
              <p className="text-xl opacity-95 leading-relaxed max-w-2xl">
                Akses materi, kerjakan kuis singkat, dan pantau progress belajarmu dengan mudah.
              </p>
            </div>
            <div className="text-7xl ml-8 opacity-90">🎓</div>
          </div>
        </div>
      </section>

      {/* Quick Actions */}
      <section className="mb-12 grid gap-6 sm:grid-cols-3">
        <button
          onClick={() => onNavigate("materials")}
          className="bg-white rounded-2xl p-8 text-left shadow-sm hover:shadow-xl transition-all duration-300 border-2 border-transparent hover:border-indigo-200"
        >
          <div className="text-5xl mb-4">📚</div>
          <div className="text-xl font-bold text-gray-900 mb-2">Materials</div>
          <div className="text-sm text-gray-600">Daftar materi & ringkasan</div>
        </button>

        <button
          onClick={onQuizOpen}
          className="bg-white rounded-2xl p-8 text-left shadow-sm hover:shadow-xl transition-all duration-300 border-2 border-transparent hover:border-indigo-200"
        >
          <div className="text-5xl mb-4">✍️</div>
          <div className="text-xl font-bold text-gray-900 mb-2">Quiz</div>
          <div className="text-sm text-gray-600">Latihan cepat</div>
        </button>

        <button
          onClick={() => onNavigate("progress")}
          className="bg-white rounded-2xl p-8 text-left shadow-sm hover:shadow-xl transition-all duration-300 border-2 border-transparent hover:border-indigo-200"
        >
          <div className="text-5xl mb-4">📊</div>
          <div className="text-xl font-bold text-gray-900 mb-2">Progress</div>
          <div className="text-sm text-gray-600">Lihat perkembangan</div>
        </button>
      </section>

      {/* Recent Materials */}
      <section className="mb-12">
        <div className="flex items-center gap-3 mb-6">
          <span className="text-3xl">📖</span>
          <h3 className="text-2xl font-bold text-gray-900">Recent materials</h3>
        </div>
        <div className="space-y-4">
          <article className="bg-white rounded-2xl p-6 shadow-sm hover:shadow-lg transition-all duration-300">
            <div className="flex justify-between items-center">
              <div className="flex gap-5 flex-1">
                <div className="text-4xl">💡</div>
                <div className="flex-1">
                  <h4 className="text-lg font-bold text-gray-900 mb-2">Week 2 — UI Principles</h4>
                  <p className="text-base text-gray-600 leading-relaxed">
                    Visibility, feedback, consistency — ringkasan singkat.
                  </p>
                </div>
              </div>
              <button 
                onClick={() => onNavigate("materials")}
                className="ml-6 px-5 py-2 text-sm text-indigo-700 font-bold hover:bg-indigo-50 rounded-lg transition-colors flex items-center gap-2"
              >
                Open <span>→</span>
              </button>
            </div>
          </article>

          <article className="bg-white rounded-2xl p-6 shadow-sm hover:shadow-lg transition-all duration-300">
            <div className="flex justify-between items-center">
              <div className="flex gap-5 flex-1">
                <div className="text-4xl">🎨</div>
                <div className="flex-1">
                  <h4 className="text-lg font-bold text-gray-900 mb-2">Week 3 — Interaction Design</h4>
                  <p className="text-base text-gray-600 leading-relaxed">
                    Pattern, affordance, recognition over recall.
                  </p>
                </div>
              </div>
              <button 
                onClick={() => onNavigate("materials")}
                className="ml-6 px-5 py-2 text-sm text-indigo-700 font-bold hover:bg-indigo-50 rounded-lg transition-colors flex items-center gap-2"
              >
                Open <span>→</span>
              </button>
            </div>
          </article>
        </div>
      </section>

      {/* Progress Overview */}
      <section>
        <div className="bg-white rounded-2xl p-8 shadow-sm">
          <div className="flex items-center justify-between mb-6">
            <div>
              <div className="text-sm font-bold text-gray-500 uppercase tracking-wider mb-2 flex items-center gap-2">
                <span>📈</span>
                <span>Overall Progress</span>
              </div>
              <div className="text-4xl font-extrabold text-gray-900">{user.progress}% completed</div>
            </div>
            <div className="text-6xl opacity-80">🎯</div>
          </div>
          <div className="w-full bg-gray-100 rounded-full h-5 overflow-hidden">
            <div
              style={{ width: `${user.progress}%` }}
              className="bg-gradient-to-r from-emerald-500 to-teal-500 h-5 rounded-full transition-all duration-700 shadow-sm"
            />
          </div>
        </div>
      </section>
    </main>
  );
}