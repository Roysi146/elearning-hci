export default function Progress({ user }) {
  const activities = [
    { id: 1, title: "Completed Week 1 Quiz", date: "10 Dec 2025", score: "100%", icon: "✅" },
    { id: 2, title: "Read Week 2 Materials", date: "9 Dec 2025", score: "—", icon: "📖" },
    { id: 3, title: "Completed Week 2 Quiz", date: "8 Dec 2025", score: "67%", icon: "✅" },
    { id: 4, title: "Read Week 1 Materials", date: "5 Dec 2025", score: "—", icon: "📖" },
  ];

  const stats = [
    { label: "Materials Read", value: "3/4", icon: "📚" },
    { label: "Quizzes Taken", value: "2/4", icon: "✍️" },
    { label: "Average Score", value: "83%", icon: "⭐" },
  ];

  return (
    <main className="max-w-5xl mx-auto px-6 py-12">
      <div className="mb-8">
        <div className="flex items-center gap-3 mb-2">
          <span className="text-3xl">📊</span>
          <h2 className="text-3xl font-bold text-gray-800">Your Progress</h2>
        </div>
        <p className="text-base text-gray-600 ml-12">Pantau perkembangan belajarmu</p>
      </div>

      {/* Overall Progress Card */}
      <section className="bg-gradient-to-br from-indigo-600 via-purple-600 to-indigo-700 rounded-2xl p-8 shadow-xl mb-8 text-white">
        <div className="flex items-center justify-between mb-6">
          <div>
            <div className="text-sm font-semibold uppercase tracking-wide opacity-90 mb-2 flex items-center gap-2">
              <span>📈</span>
              <span>Overall Completion</span>
            </div>
            <div className="text-5xl font-bold">{user.progress}%</div>
          </div>
          <div className="text-6xl">🎯</div>
        </div>
        <div className="w-full bg-white/20 rounded-full h-5 overflow-hidden">
          <div
            style={{ width: `${user.progress}%` }}
            className="bg-white h-5 rounded-full transition-all duration-500 shadow-lg"
          />
        </div>
      </section>

      {/* Stats Grid */}
      <section className="grid gap-5 sm:grid-cols-3 mb-10">
        {stats.map((stat, idx) => (
          <div key={idx} className="bg-white rounded-xl p-6 shadow-md border border-gray-100 text-center hover:shadow-lg transition-shadow">
            <div className="text-4xl mb-3">{stat.icon}</div>
            <div className="text-3xl font-bold text-indigo-600 mb-2">{stat.value}</div>
            <div className="text-sm font-semibold text-gray-600 uppercase tracking-wide">
              {stat.label}
            </div>
          </div>
        ))}
      </section>

      {/* Recent Activity */}
      <section>
        <div className="flex items-center gap-2 mb-5">
          <span className="text-2xl">🕒</span>
          <h3 className="text-2xl font-bold text-gray-800">Recent Activity</h3>
        </div>
        <div className="space-y-4">
          {activities.map((activity) => (
            <article key={activity.id} className="bg-white rounded-xl p-6 shadow-md hover:shadow-lg transition-shadow duration-300 border border-gray-100">
              <div className="flex justify-between items-center">
                <div className="flex items-center gap-4 flex-1">
                  <div className="text-3xl">{activity.icon}</div>
                  <div className="flex-1">
                    <h4 className="text-lg font-bold text-gray-800 mb-1">{activity.title}</h4>
                    <p className="text-sm text-gray-500 flex items-center gap-1">
                      <span>📅</span> {activity.date}
                    </p>
                  </div>
                </div>
                <div className="text-lg font-bold text-indigo-600 ml-4">{activity.score}</div>
              </div>
            </article>
          ))}
        </div>
      </section>
    </main>
  );
}