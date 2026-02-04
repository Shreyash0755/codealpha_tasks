export default function AuthLayout({ title, subtitle, children }) {
  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-50 px-4">
      <div className="w-full max-w-md">
        {/* Logo */}
        <div className="flex flex-col items-center mb-6">
          <div className="flex items-center gap-2 text-indigo-600 text-2xl font-bold">
            <span className="p-2 bg-indigo-600 text-white rounded-xl">🎥</span>
            SyncBoard
          </div>
          <p className="text-gray-500 mt-2 text-sm">{subtitle}</p>
        </div>

        {/* Card */}
        <div className="bg-white rounded-2xl shadow-lg p-6">
          <h2 className="text-xl font-semibold text-center mb-6">
            {title}
          </h2>

          {children}
        </div>
      </div>
    </div>
  );
}
