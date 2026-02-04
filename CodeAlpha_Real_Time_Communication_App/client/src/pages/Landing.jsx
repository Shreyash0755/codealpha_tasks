function Landing({ onStart, onSignIn  }) {
  return (
    <div className="min-h-screen bg-gray-50">
      <nav className="flex items-center justify-between px-10 py-4 bg-white shadow-sm">
        <div className="flex items-center gap-2">
          <div className="bg-purple-600 text-white p-2 rounded-lg">
            📹
          </div>
          <span className="text-xl font-bold text-purple-600">
            SyncBoard
          </span>
        </div>

        <div className="flex items-center gap-6">
          <button
  onClick={onSignIn}
  className="text-gray-700 hover:text-black"
>
  Sign In
</button>

          <button className="bg-purple-600 hover:bg-purple-700 text-white px-4 py-2 rounded-lg">
            Get Started
          </button>
        </div>
      </nav>

      <section className="flex flex-col items-center text-center px-6 mt-28">
        <h1 className="text-5xl font-extrabold text-gray-900 leading-tight">
          Collaborate in{" "}
          <span className="text-purple-600">Real-Time</span>
          <br />
          Like Never Before
        </h1>

        <p className="mt-6 max-w-2xl text-gray-600 text-lg">
          Video calls, whiteboard, and file sharing — all in one place.
          Perfect for study groups, project teams, and remote collaboration.
        </p>

        <div className="flex gap-4 mt-10">
          <button
            onClick={onStart}
            className="bg-purple-600 hover:bg-purple-700 text-white px-8 py-3 rounded-xl text-lg"
          >
            Start a Room →
          </button>

          <button className="bg-white border border-gray-300 hover:bg-gray-100 px-8 py-3 rounded-xl text-lg">
            Learn More
          </button>
        </div>
      </section>

      <section className="mt-32 px-10">
        <h2 className="text-3xl font-bold text-center mb-12">
          Everything You Need to Collaborate
        </h2>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          <Feature
            title="HD Video Calls"
            desc="Crystal clear video with low latency for seamless collaboration"
            icon="🎥"
          />
          <Feature
            title="Real-time Whiteboard"
            desc="Draw, sketch, and brainstorm together on a shared canvas"
            icon="✏️"
          />
          <Feature
            title="File Sharing"
            desc="Share documents, images, and files instantly with your team"
            icon="📁"
          />
          <Feature
            title="Easy Collaboration"
            desc="Join rooms with a simple code and start collaborating in seconds"
            icon="👥"
          />
        </div>
      </section>

      <section className="mt-40 px-6">
        <div className="max-w-6xl mx-auto bg-gradient-to-r from-indigo-600 to-purple-600 rounded-3xl py-20 px-10 text-center text-white shadow-xl">
          <h2 className="text-4xl font-bold mb-4">
            Ready to Get Started?
          </h2>

          <p className="text-lg mb-8">
            Create your first room in seconds. No credit card required.
          </p>

          <button
            onClick={onStart}
            className="bg-white text-purple-600 font-semibold px-8 py-3 rounded-xl hover:bg-gray-100 transition"
          >
            Create Free Room →
          </button>
        </div>
      </section>

      <footer className="mt-32 px-10 py-8 flex justify-between items-center text-gray-500">
        <div className="flex items-center gap-2">
          <div className="bg-purple-600 text-white p-2 rounded-lg">
            📹
          </div>
          <span className="font-bold text-purple-600">
            SyncBoard
          </span>
        </div>

        <p className="text-sm">
          © 2024 SyncBoard. Built for students.
        </p>
      </footer>
    </div>
  );
}

function Feature({ title, desc, icon }) {
  return (
    <div className="bg-white p-6 rounded-2xl shadow hover:shadow-md transition">
      <div className="text-3xl mb-4">{icon}</div>
      <h3 className="font-semibold text-lg mb-2">{title}</h3>
      <p className="text-gray-600 text-sm">{desc}</p>
    </div>
  );
}

export default Landing;
