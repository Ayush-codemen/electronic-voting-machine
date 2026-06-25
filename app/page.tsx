import Link from 'next/link';

export default function Page() {
  return (
    <main className="min-h-screen bg-gradient-to-br from-slate-900 to-slate-800 flex flex-col items-center justify-center text-white p-4">
      <div className="text-center mb-12">
        <h1 className="text-5xl font-bold mb-4">Electronic Voting Machine</h1>
        <p className="text-xl text-gray-400">Secure, Transparent, and Efficient Voting System</p>
      </div>

      <div className="grid md:grid-cols-3 gap-8 max-w-4xl w-full">
        {/* Admin Portal */}
        <Link
          href="/admin-login"
          className="group bg-gradient-to-br from-blue-500 to-blue-600 hover:from-blue-600 hover:to-blue-700 rounded-xl p-8 text-center transition transform hover:scale-105"
        >
          <div className="text-4xl mb-4">👨‍💼</div>
          <h2 className="text-2xl font-bold mb-2">Admin Portal</h2>
          <p className="text-gray-100 mb-4">Manage elections, candidates, and voters</p>
          <span className="inline-block px-4 py-2 bg-white text-blue-600 rounded-lg font-semibold group-hover:bg-gray-100">
            Login
          </span>
        </Link>

        {/* Officer Portal */}
        <Link
          href="/officer-login"
          className="group bg-gradient-to-br from-green-500 to-green-600 hover:from-green-600 hover:to-green-700 rounded-xl p-8 text-center transition transform hover:scale-105"
        >
          <div className="text-4xl mb-4">👮</div>
          <h2 className="text-2xl font-bold mb-2">Officer Portal</h2>
          <p className="text-gray-100 mb-4">Verify voters and monitor elections</p>
          <span className="inline-block px-4 py-2 bg-white text-green-600 rounded-lg font-semibold group-hover:bg-gray-100">
            Login
          </span>
        </Link>

        {/* Voter Portal */}
        <Link
          href="/voter-login"
          className="group bg-gradient-to-br from-purple-500 to-purple-600 hover:from-purple-600 hover:to-purple-700 rounded-xl p-8 text-center transition transform hover:scale-105"
        >
          <div className="text-4xl mb-4">🗳️</div>
          <h2 className="text-2xl font-bold mb-2">Voter Portal</h2>
          <p className="text-gray-100 mb-4">Cast your vote securely and anonymously</p>
          <span className="inline-block px-4 py-2 bg-white text-purple-600 rounded-lg font-semibold group-hover:bg-gray-100">
            Login / Register
          </span>
        </Link>
      </div>

      <div className="mt-12 text-center text-gray-400 text-sm">
        <p>© 2024 Electronic Voting Machine. Ensuring Democracy Through Technology.</p>
      </div>
    </main>
  );
}
