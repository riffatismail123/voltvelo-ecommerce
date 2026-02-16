export default function BlogPage() {
  const posts = [
    {
      title: "The Future of Solid-State Batteries",
      date: "Feb 12, 2026",
      cat: "Tech",
      img: "https://images.unsplash.com/photo-1603732551658-5fabbafa84eb?q=80&w=1600&auto=format&fit=crop",
    },
    {
      title: "Top 5 Scenic Rides in the Tri-State Area",
      date: "Feb 10, 2026",
      cat: "Lifestyle",
      img: "https://images.unsplash.com/photo-1500530855697-b586d89ba3ee?q=80&w=1600&auto=format&fit=crop",
    },
    {
      title: "Maintaining Your E-Scooter in Winter",
      date: "Feb 05, 2026",
      cat: "Maintenance",
      img: "https://images.unsplash.com/photo-1558981285-6f0c94958bb6?q=80&w=1600&auto=format&fit=crop",
    },
  ];

  return (
    <div className="max-w-7xl mx-auto px-6 py-16">
      <header className="mb-20 text-center">
        <h1 className="text-5xl md:text-6xl font-black mb-6 bg-linear-to-r from-blue-600 to-indigo-600 bg-clip-text text-transparent">
          The Volt Journal
        </h1>
        <p className="text-slate-500 text-lg">
          Insights into the electric revolution and two-wheel lifestyle.
        </p>
      </header>

      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-10">
        {posts.map((post, i) => (
          <article
            key={i}
            className="group bg-white rounded-3xl overflow-hidden shadow-lg hover:shadow-2xl transition duration-500"
          >
            <div className="h-64 overflow-hidden relative">
              <img
                src={post.img}
                alt={post.title}
                className="w-full h-full object-cover group-hover:scale-110 transition duration-700"
              />

              <div className="absolute inset-0 bg-linear-to-t from-black/60 to-transparent"></div>

              <span className="absolute top-4 left-4 bg-white/90 backdrop-blur px-4 py-1 rounded-full text-xs font-bold shadow">
                {post.cat}
              </span>
            </div>

            <div className="p-6">
              <p className="text-sm text-slate-400 mb-2">{post.date}</p>

              <h3 className="text-xl font-bold group-hover:text-blue-600 transition">
                {post.title}
              </h3>

              <p className="text-slate-600 mt-3 line-clamp-2">
                Exploring the latest breakthroughs in high-density energy storage for the next generation of VoltVelo bikes...
              </p>
            </div>
          </article>
        ))}
      </div>
    </div>
  );
}
